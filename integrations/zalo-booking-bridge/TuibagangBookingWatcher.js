import fs from "node:fs";
import path from "node:path";

const ROOM_LABELS = {
  "phong-doi": "Phòng đôi",
  "phong-gia-dinh": "Deluxe Family Room",
};

const DEFAULT_POLL_INTERVAL_MS = 15_000;
const MIN_POLL_INTERVAL_MS = 5_000;
const REQUEST_TIMEOUT_MS = 12_000;
const TOKEN_REFRESH_BUFFER_MS = 60_000;
const MAX_NOTIFIED_IDS = 200;

function formatDisplayDate(isoDate) {
  if (typeof isoDate !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    return String(isoDate ?? "");
  }
  return isoDate.split("-").reverse().join("/");
}

/**
 * Định dạng tin nhắn thông báo đơn đặt phòng mới gửi vào nhóm Zalo lễ tân.
 */
export function formatNewBookingAlert(booking, adminUrl = "https://banhfuli1509-cmd.github.io/Tuibagang/quan-tri/") {
  const roomName = ROOM_LABELS[booking.room_slug] ?? booking.room_slug;
  const lines = [
    "[TÚI BA GANG] CÓ YÊU CẦU ĐẶT PHÒNG MỚI",
    `- Khách: ${booking.full_name}`,
    `- Liên hệ: ${booking.contact}`,
    `- Hạng phòng: ${roomName}`,
    `- Lưu trú: ${formatDisplayDate(booking.check_in)} → ${formatDisplayDate(booking.check_out)} (${booking.guests} khách)`,
  ];

  if (booking.note && String(booking.note).trim()) {
    lines.push(`- Ghi chú: ${String(booking.note).trim()}`);
  }

  lines.push(`- Mã tra cứu: ${booking.booking_code}`);
  if (adminUrl) {
    lines.push(`- Xử lý tại: ${adminUrl}`);
  }

  return lines.join("\n");
}

function readCursorFile(cursorPath, nowIso) {
  try {
    if (!fs.existsSync(cursorPath)) {
      return { lastCreatedAt: nowIso, notifiedIds: [], initialized: false };
    }
    const raw = JSON.parse(fs.readFileSync(cursorPath, "utf8"));
    return {
      lastCreatedAt: typeof raw?.lastCreatedAt === "string" ? raw.lastCreatedAt : nowIso,
      notifiedIds: Array.isArray(raw?.notifiedIds)
        ? raw.notifiedIds.filter((id) => typeof id === "string").slice(-MAX_NOTIFIED_IDS)
        : [],
      initialized: true,
    };
  } catch {
    return { lastCreatedAt: nowIso, notifiedIds: [], initialized: false };
  }
}

function writeCursorFile(cursorPath, state) {
  fs.mkdirSync(path.dirname(cursorPath), { recursive: true });
  fs.writeFileSync(
    cursorPath,
    JSON.stringify(
      {
        lastCreatedAt: state.lastCreatedAt,
        notifiedIds: state.notifiedIds.slice(-MAX_NOTIFIED_IDS),
      },
      null,
      2,
    ),
    "utf8",
  );
}

/**
 * Tạo watcher đọc đơn đặt phòng mới từ Supabase (tài khoản admin RLS) và đẩy vào nhóm Zalo qua ZcaAdapter.
 */
export function createTuibagangBookingWatcher({
  adapter,
  logger = console,
  env = process.env,
  fetchImpl = globalThis.fetch,
}) {
  const supabaseUrl = env.TUIBAGANG_SUPABASE_URL?.trim()?.replace(/\/+$/, "") ?? "";
  const publishableKey = env.TUIBAGANG_SUPABASE_PUBLISHABLE_KEY?.trim() ?? "";
  const adminEmail = env.TUIBAGANG_ADMIN_EMAIL?.trim() ?? "";
  const adminPassword = env.TUIBAGANG_ADMIN_PASSWORD ?? "";
  const threadId = env.TUIBAGANG_ZALO_GROUP_ID?.trim() ?? "";
  const threadType = env.TUIBAGANG_ZALO_THREAD_TYPE?.trim() === "user" ? "user" : "group";
  const adminUrl =
    env.TUIBAGANG_ADMIN_URL?.trim() ||
    "https://banhfuli1509-cmd.github.io/Tuibagang/quan-tri/";
  const parsedInterval = Number(env.TUIBAGANG_POLL_INTERVAL_MS ?? DEFAULT_POLL_INTERVAL_MS);
  const pollIntervalMs = Number.isFinite(parsedInterval)
    ? Math.max(MIN_POLL_INTERVAL_MS, parsedInterval)
    : DEFAULT_POLL_INTERVAL_MS;
  const cursorPath = path.resolve(
    env.TUIBAGANG_CURSOR_PATH?.trim() || "Data/tuibagang-booking-cursor.json",
  );

  const missing = [];
  if (!supabaseUrl) missing.push("TUIBAGANG_SUPABASE_URL");
  if (!publishableKey) missing.push("TUIBAGANG_SUPABASE_PUBLISHABLE_KEY");
  if (!adminEmail) missing.push("TUIBAGANG_ADMIN_EMAIL");
  if (!adminPassword) missing.push("TUIBAGANG_ADMIN_PASSWORD");
  if (!threadId) missing.push("TUIBAGANG_ZALO_GROUP_ID");

  let stopped = false;
  let timer = null;
  let polling = false;
  let accessToken = "";
  let tokenExpiresAt = 0;

  async function requestJson(apiPath, { method = "GET", body, token } = {}) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
      const response = await fetchImpl(`${supabaseUrl}${apiPath}`, {
        method,
        headers: {
          apikey: publishableKey,
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
          ...(body ? { "Content-Type": "application/json" } : {}),
        },
        body: body ? JSON.stringify(body) : undefined,
        signal: controller.signal,
      });

      const payload = await response.json().catch(() => null);
      return { ok: response.ok, status: response.status, payload };
    } finally {
      clearTimeout(timeout);
    }
  }

  async function ensureAdminSession(forceRefresh = false) {
    if (!forceRefresh && accessToken && Date.now() + TOKEN_REFRESH_BUFFER_MS < tokenExpiresAt) {
      return accessToken;
    }

    const authRes = await requestJson("/auth/v1/token?grant_type=password", {
      method: "POST",
      body: { email: adminEmail, password: adminPassword },
    });

    if (!authRes.ok || !authRes.payload?.access_token) {
      throw new Error(`Đăng nhập Supabase thất bại (HTTP ${authRes.status})`);
    }

    const token = authRes.payload.access_token;
    const permRes = await requestJson("/rest/v1/rpc/tbgang_is_booking_admin", {
      method: "POST",
      body: {},
      token,
    });

    if (!permRes.ok || permRes.payload !== true) {
      throw new Error("Tài khoản chưa có quyền tuibagang_booking_admin");
    }

    const expiresInSec = Number(authRes.payload.expires_in ?? 3600);
    accessToken = token;
    tokenExpiresAt = Date.now() + Math.max(120, expiresInSec) * 1000;
    return accessToken;
  }

  async function fetchNewBookings(sinceIso) {
    const columns =
      "id,booking_code,full_name,contact,room_slug,check_in,check_out,guests,note,status,created_at";
    const queryPath = `/rest/v1/tbgang_bookings?select=${columns}&created_at=gt.${encodeURIComponent(sinceIso)}&order=created_at.asc&limit=20`;

    let token = await ensureAdminSession(false);
    let res = await requestJson(queryPath, { token });

    // Nếu token hết hạn hoặc bị thu hồi sớm, đăng nhập lại một lần trước khi báo lỗi.
    if (res.status === 401 || res.status === 403) {
      token = await ensureAdminSession(true);
      res = await requestJson(queryPath, { token });
    }

    if (!res.ok || !Array.isArray(res.payload)) {
      throw new Error(`Không đọc được danh sách đơn đặt phòng (HTTP ${res.status})`);
    }

    return res.payload;
  }

  async function pollOnce() {
    if (missing.length > 0 || polling) {
      return { sent: 0, skipped: missing.length > 0 };
    }
    if (typeof adapter?.sendText !== "function") {
      throw new Error("ZcaAdapter thiếu phương thức sendText");
    }

    polling = true;
    try {
      const state = readCursorFile(cursorPath, new Date().toISOString());
      if (!state.initialized) {
        // Khởi tạo mốc thời gian lần đầu để không gửi hàng loạt đơn cũ vào nhóm Zalo.
        writeCursorFile(cursorPath, state);
      }

      const rows = await fetchNewBookings(state.lastCreatedAt);
      const seen = new Set(state.notifiedIds);
      let sentCount = 0;

      for (const row of rows) {
        if (!row?.id || seen.has(row.id)) continue;

        const text = formatNewBookingAlert(row, adminUrl);
        await adapter.sendText({ threadId, threadType, text });

        seen.add(row.id);
        state.notifiedIds = [...seen].slice(-MAX_NOTIFIED_IDS);
        if (typeof row.created_at === "string" && row.created_at > state.lastCreatedAt) {
          state.lastCreatedAt = row.created_at;
        }
        // Lưu cursor ngay sau mỗi đơn gửi thành công để không mất đơn hoặc gửi lặp nếu đơn sau lỗi.
        writeCursorFile(cursorPath, state);
        sentCount += 1;
      }

      return { sent: sentCount, skipped: false };
    } finally {
      polling = false;
    }
  }

  function scheduleNext() {
    if (stopped) return;
    timer = setTimeout(async () => {
      try {
        await pollOnce();
      } catch (err) {
        logger?.warn?.("[TuibagangZalo] Lỗi đồng bộ đơn đặt phòng:", {
          message: err?.message ?? String(err),
        });
      } finally {
        scheduleNext();
      }
    }, pollIntervalMs);

    if (typeof timer.unref === "function") {
      timer.unref();
    }
  }

  function start() {
    if (missing.length > 0) {
      logger?.warn?.(
        `[TuibagangZalo] Tắt theo dõi đơn mới vì thiếu biến môi trường: ${missing.join(", ")}`,
      );
      return { started: false, pollOnce, stop };
    }

    stopped = false;
    void pollOnce().catch((err) => {
      logger?.warn?.("[TuibagangZalo] Lần kiểm tra đầu gặp lỗi:", {
        message: err?.message ?? String(err),
      });
    });
    scheduleNext();
    logger?.info?.(
      `[TuibagangZalo] Đã bật thông báo đơn mới về nhóm ${threadId} (chu kỳ ${pollIntervalMs}ms).`,
    );
    return { started: true, pollOnce, stop };
  }

  function stop() {
    stopped = true;
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  }

  return {
    started: missing.length === 0,
    start,
    pollOnce,
    stop,
  };
}

/**
 * Hàm tiện ích gọi trực tiếp từ `zalo.js` của HNNP Bot sau khi đăng nhập thành công.
 */
export function startTuibagangBookingWatcher(bot, logger = bot?.logger ?? console) {
  const watcher = createTuibagangBookingWatcher({
    adapter: bot?.adapter,
    logger,
  });
  return watcher.start();
}

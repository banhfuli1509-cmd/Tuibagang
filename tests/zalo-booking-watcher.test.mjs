import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  createTuibagangBookingWatcher,
  formatNewBookingAlert,
} from "../integrations/zalo-booking-bridge/TuibagangBookingWatcher.js";

test("formatNewBookingAlert formats booking details in Vietnamese", () => {
  const message = formatNewBookingAlert(
    {
      booking_code: "0123456789abcdef0123456789abcdef",
      full_name: "Nguyễn Thị Lan",
      contact: "0912345678",
      room_slug: "phong-gia-dinh",
      check_in: "2026-12-20",
      check_out: "2026-12-22",
      guests: 4,
      note: "Đến khoảng 14h",
    },
    "https://example.test/quan-tri/",
  );

  assert.match(message, /Nguyễn Thị Lan/);
  assert.match(message, /Deluxe Family Room/);
  assert.match(message, /20\/12\/2026 → 22\/12\/2026 \(4 khách\)/);
  assert.match(message, /Đến khoảng 14h/);
  assert.match(message, /0123456789abcdef0123456789abcdef/);
  assert.match(message, /https:\/\/example\.test\/quan-tri\//);
});

test("createTuibagangBookingWatcher polls new bookings, sends Zalo group messages, and deduplicates", async (t) => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "tbgang-zalo-"));
  const cursorPath = path.join(tempDir, "cursor.json");
  t.after(() => {
    fs.rmSync(tempDir, { recursive: true, force: true });
  });

  // Ghi trước mốc cursor cũ hơn đơn kiểm thử.
  fs.writeFileSync(
    cursorPath,
    JSON.stringify({ lastCreatedAt: "2026-12-08T00:00:00.000Z", notifiedIds: [] }),
    "utf8",
  );

  const sentMessages = [];
  const adapter = {
    async sendText(payload) {
      sentMessages.push(payload);
    },
  };

  const mockBooking = {
    id: "bk-001",
    booking_code: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    full_name: "Lê Minh",
    contact: "0988111222",
    room_slug: "phong-doi",
    check_in: "2026-12-10",
    check_out: "2026-12-12",
    guests: 2,
    note: null,
    status: "pending",
    created_at: "2026-12-08T01:05:00.000Z",
  };

  let bookingFetchCount = 0;
  const fetchImpl = async (url) => {
    if (url.endsWith("/auth/v1/token?grant_type=password")) {
      return Response.json({ access_token: "jwt-admin-token", expires_in: 3600 }, { status: 200 });
    }
    if (url.endsWith("/rest/v1/rpc/tbgang_is_booking_admin")) {
      return Response.json(true, { status: 200 });
    }
    if (url.includes("/rest/v1/tbgang_bookings?")) {
      bookingFetchCount += 1;
      return Response.json([mockBooking], { status: 200 });
    }
    return Response.json({ error: "unexpected" }, { status: 404 });
  };

  const watcher = createTuibagangBookingWatcher({
    adapter,
    logger: { info() {}, warn() {}, error() {} },
    fetchImpl,
    env: {
      TUIBAGANG_SUPABASE_URL: "https://booking.test.invalid",
      TUIBAGANG_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_test",
      TUIBAGANG_ADMIN_EMAIL: "admin@test.invalid",
      TUIBAGANG_ADMIN_PASSWORD: "secret",
      TUIBAGANG_ZALO_GROUP_ID: "987654321",
      TUIBAGANG_CURSOR_PATH: cursorPath,
    },
  });

  const firstRun = await watcher.pollOnce();
  assert.equal(firstRun.sent, 1);
  assert.equal(sentMessages.length, 1);
  assert.equal(sentMessages[0].threadId, "987654321");
  assert.equal(sentMessages[0].threadType, "group");
  assert.match(sentMessages[0].text, /Lê Minh/);

  // Gọi lần 2 cùng danh sách trả về: không được gửi trùng.
  const secondRun = await watcher.pollOnce();
  assert.equal(secondRun.sent, 0);
  assert.equal(sentMessages.length, 1);
  assert.equal(bookingFetchCount, 2);

  const savedCursor = JSON.parse(fs.readFileSync(cursorPath, "utf8"));
  assert.equal(savedCursor.lastCreatedAt, "2026-12-08T01:05:00.000Z");
  assert.deepEqual(savedCursor.notifiedIds, ["bk-001"]);
});

test("createTuibagangBookingWatcher disables safely when env is incomplete", async () => {
  const warnings = [];
  const watcher = createTuibagangBookingWatcher({
    adapter: { async sendText() {} },
    logger: {
      info() {},
      warn(msg) {
        warnings.push(msg);
      },
    },
    env: {},
  });

  const started = watcher.start();
  assert.equal(started.started, false);
  assert.equal(warnings.length, 1);
  const res = await watcher.pollOnce();
  assert.equal(res.skipped, true);
});

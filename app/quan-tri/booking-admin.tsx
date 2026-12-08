"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { BookingApiError, bookingApi, bookingAvailable } from "@/lib/booking-api";
import {
  bookingStatuses,
  bookingTransitions,
  buildBookingsCsv,
  buildConfirmationMessage,
  displayBookingDate,
  filterAdminBookings,
  isAdminBooking,
  vietnamDateOffset,
  type AdminBooking,
  type BookingStatus,
} from "@/lib/booking";
import { hotel } from "@/lib/hotel";
import { findRoom } from "@/lib/rooms";

const pageSize = 20;
const bookingsPath = "/rest/v1/tbgang_bookings";
const baseColumns = "id,booking_code,room_slug,check_in,check_out,guests,status,full_name,contact,note";
const fullColumns = `${baseColumns},internal_notes`;

type StatusFilter = "all" | BookingStatus;

type FetchFilters = {
  status: StatusFilter;
  checkInFrom: string;
  checkInTo: string;
  limit: number;
  offset: number;
};

const subscribeToHydration = () => () => {};

function signInErrorMessage(error: unknown) {
  if (error instanceof BookingApiError && error.status !== undefined) {
    if (error.providerCode === "invalid_credentials") return "Email hoặc mật khẩu không đúng.";
    if (error.providerCode === "email_not_confirmed") return "Email của tài khoản chưa được xác nhận.";
    if (error.status === 429) return "Có quá nhiều lần đăng nhập. Vui lòng đợi rồi thử lại.";
    return "Supabase chưa chấp nhận đăng nhập. Vui lòng thử lại sau.";
  }
  return "Chưa nhận được phản hồi đăng nhập. Kiểm tra kết nối rồi thử lại.";
}

function nextMonthStart(monthStr: string) {
  const [year, month] = monthStr.split("-").map(Number);
  const next = new Date(Date.UTC(year, month, 1));
  return next.toISOString().slice(0, 10);
}

function buildBookingQuery(filters: FetchFilters, columns: string) {
  const parts = [`select=${columns}`];
  if (filters.status !== "all") parts.push(`status=eq.${filters.status}`);
  if (filters.checkInFrom) parts.push(`check_in=gte.${filters.checkInFrom}`);
  if (filters.checkInTo) parts.push(`check_in=lte.${filters.checkInTo}`);
  parts.push("order=created_at.desc,id.desc");
  parts.push(`limit=${filters.limit}`);
  parts.push(`offset=${filters.offset}`);
  return `${bookingsPath}?${parts.join("&")}`;
}

async function fetchBookingsWithFallback(
  token: string,
  filters: FetchFilters,
): Promise<{ rows: AdminBooking[]; hasInternalNotes: boolean }> {
  const validateRows = (data: unknown): data is AdminBooking[] =>
    Array.isArray(data) && data.every(isAdminBooking);

  try {
    const rows = await bookingApi<AdminBooking[]>(buildBookingQuery(filters, fullColumns), {
      token,
      validate: validateRows,
    });
    return { rows, hasInternalNotes: true };
  } catch (error) {
    // Tương thích ngược nếu database chưa chạy migration bổ sung cột internal_notes.
    if (error instanceof BookingApiError && error.code === "BAD_REQUEST") {
      const rows = await bookingApi<AdminBooking[]>(buildBookingQuery(filters, baseColumns), {
        token,
        validate: validateRows,
      });
      return { rows, hasInternalNotes: false };
    }
    throw error;
  }
}

export function BookingAdmin() {
  const formReady = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const defaultMonth = vietnamDateOffset(0).slice(0, 7);

  const [token, setToken] = useState("");
  const [bookings, setBookings] = useState<AdminBooking[] | null>(null);
  const [hasInternalNotes, setHasInternalNotes] = useState(true);
  const [page, setPage] = useState(0);
  const [filter, setFilter] = useState<StatusFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [checkInFrom, setCheckInFrom] = useState("");
  const [checkInTo, setCheckInTo] = useState("");
  const [csvMonth, setCsvMonth] = useState(defaultMonth);
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [copiedId, setCopiedId] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  function syncDrafts(rows: AdminBooking[]) {
    setNoteDrafts((prev) => {
      const next: Record<string, string> = { ...prev };
      for (const row of rows) {
        if (!(row.id in next)) {
          next[row.id] = row.internal_notes ?? "";
        }
      }
      return next;
    });
  }

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!formReady || busy) return;
    const form = event.currentTarget;
    const emailField = form.elements.namedItem("email") as HTMLInputElement;
    const passwordField = form.elements.namedItem("password") as HTMLInputElement;
    const email = emailField.value.trim();
    const password = passwordField.value;

    if (!email || emailField.validity.typeMismatch) {
      setMessage("Nhập địa chỉ email quản trị hợp lệ.");
      emailField.focus();
      return;
    }
    if (!password) {
      setMessage("Nhập mật khẩu để đăng nhập.");
      passwordField.focus();
      return;
    }

    setBusy(true);
    setMessage("");
    let phase: "credentials" | "permission" | "bookings" = "credentials";
    try {
      const session = await bookingApi<{ access_token: string }>("/auth/v1/token?grant_type=password", {
        method: "POST",
        body: { email, password },
        validate: (data): data is { access_token: string } =>
          Boolean(data && typeof data === "object" && "access_token" in data &&
            typeof data.access_token === "string" && data.access_token),
      });

      phase = "permission";
      const allowed = await bookingApi<boolean>("/rest/v1/rpc/tbgang_is_booking_admin", {
        method: "POST",
        body: {},
        token: session.access_token,
        validate: (data): data is boolean => typeof data === "boolean",
      });
      if (allowed !== true) {
        setMessage("Tài khoản chưa được cấp quyền quản trị đặt phòng.");
        return;
      }

      phase = "bookings";
      setPage(0);
      setFilter("all");
      setSearchQuery("");
      setCheckInFrom("");
      setCheckInTo("");
      setBookings(null);
      setToken(session.access_token);
      const result = await fetchBookingsWithFallback(session.access_token, {
        status: "all",
        checkInFrom: "",
        checkInTo: "",
        limit: pageSize + 1,
        offset: 0,
      });
      setHasInternalNotes(result.hasInternalNotes);
      setBookings(result.rows);
      syncDrafts(result.rows);
    } catch (error) {
      if (phase === "credentials") setMessage(signInErrorMessage(error));
      if (phase === "permission") setMessage("Đã xác thực tài khoản nhưng chưa kiểm tra được quyền quản trị. Vui lòng thử lại.");
      if (phase === "bookings") setMessage("Đã đăng nhập nhưng chưa tải được danh sách. Bấm Làm mới để thử lại.");
    } finally {
      passwordField.value = "";
      setBusy(false);
    }
  }

  async function loadPage(
    nextPage: number,
    nextFilter: StatusFilter = filter,
    nextFrom: string = checkInFrom,
    nextTo: string = checkInTo,
  ) {
    setBusy(true);
    setMessage("");
    try {
      const result = await fetchBookingsWithFallback(token, {
        status: nextFilter,
        checkInFrom: nextFrom,
        checkInTo: nextTo,
        limit: nextFilter === "all" && searchQuery.trim() ? 200 : pageSize + 1,
        offset: nextPage * pageSize,
      });
      setHasInternalNotes(result.hasInternalNotes);
      setBookings(result.rows);
      syncDrafts(result.rows);
      setPage(nextPage);
      setFilter(nextFilter);
    } catch {
      setMessage("Chưa tải được danh sách. Hãy làm mới hoặc đăng nhập lại nếu phiên đã hết hạn.");
    } finally {
      setBusy(false);
    }
  }

  async function updateStatus(booking: AdminBooking, status: BookingStatus) {
    setBusy(true);
    setMessage("");
    const activeColumns = hasInternalNotes ? fullColumns : baseColumns;
    try {
      const [updated] = await bookingApi<AdminBooking[]>(
        `${bookingsPath}?id=eq.${booking.id}&status=eq.${booking.status}&select=${activeColumns}`,
        {
          method: "PATCH",
          body: { status },
          token,
          validate: (data): data is AdminBooking[] =>
            Array.isArray(data) && data.every(isAdminBooking),
        },
      );
      if (!updated) {
        setMessage("Yêu cầu đã thay đổi hoặc phiên đã hết hạn. Hãy làm mới danh sách.");
        return;
      }
      setBookings((current) => {
        if (!current) return null;
        if (filter !== "all" && updated.status !== filter) {
          return current.filter((row) => row.id !== updated.id);
        }
        return current.map((row) => (row.id === updated.id ? updated : row));
      });
    } catch {
      setMessage("Chưa cập nhật được trạng thái. Hãy làm mới danh sách hoặc đăng nhập lại.");
    } finally {
      setBusy(false);
    }
  }

  async function saveInternalNote(booking: AdminBooking) {
    if (!hasInternalNotes) return;
    const draft = (noteDrafts[booking.id] ?? "").trim();
    if (draft.length > 2000) {
      setMessage("Ghi chú nội bộ tối đa 2000 ký tự.");
      return;
    }

    setBusy(true);
    setMessage("");
    try {
      const [updated] = await bookingApi<AdminBooking[]>(
        `${bookingsPath}?id=eq.${booking.id}&select=${fullColumns}`,
        {
          method: "PATCH",
          body: { internal_notes: draft || null },
          token,
          validate: (data): data is AdminBooking[] =>
            Array.isArray(data) && data.every(isAdminBooking),
        },
      );
      if (!updated) {
        setMessage("Không tìm thấy yêu cầu để lưu ghi chú. Hãy làm mới danh sách.");
        return;
      }
      setBookings((current) =>
        current ? current.map((row) => (row.id === updated.id ? updated : row)) : current,
      );
      setNoteDrafts((prev) => ({ ...prev, [updated.id]: updated.internal_notes ?? "" }));
      setMessage(`Đã lưu ghi chú nội bộ cho khách ${updated.full_name}.`);
    } catch {
      setMessage("Chưa lưu được ghi chú nội bộ. Kiểm tra migration hoặc đăng nhập lại.");
    } finally {
      setBusy(false);
    }
  }

  async function copyConfirmationTemplate(booking: AdminBooking) {
    const roomName = findRoom(booking.room_slug)?.name ?? booking.room_slug;
    const template = buildConfirmationMessage(booking, roomName, hotel);
    try {
      await navigator.clipboard.writeText(template);
      setCopiedId(booking.id);
      setTimeout(() => {
        setCopiedId((current) => (current === booking.id ? "" : current));
      }, 2500);
    } catch {
      setMessage("Không sao chép tự động được trên trình duyệt này.");
    }
  }

  async function exportMonthlyCsv() {
    if (!/^\d{4}-\d{2}$/.test(csvMonth)) {
      setMessage("Chọn đúng tháng cần xuất CSV.");
      return;
    }
    setBusy(true);
    setMessage("");
    try {
      const monthStart = `${csvMonth}-01`;
      const monthEnd = nextMonthStart(csvMonth);
      const activeColumns = hasInternalNotes ? fullColumns : baseColumns;
      const rows = await bookingApi<AdminBooking[]>(
        `${bookingsPath}?select=${activeColumns}&check_in=gte.${monthStart}&check_in=lt.${monthEnd}&order=check_in.asc,created_at.asc&limit=500`,
        {
          token,
          validate: (data): data is AdminBooking[] =>
            Array.isArray(data) && data.every(isAdminBooking),
        },
      );

      const csv = buildBookingsCsv(
        rows,
        (slug) => findRoom(slug)?.name ?? slug,
      );
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `tuibagang-dat-phong-${csvMonth}.csv`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
      setMessage(`Đã xuất ${rows.length} đơn nhận phòng trong tháng ${csvMonth}.`);
    } catch {
      setMessage("Chưa xuất được tệp CSV. Vui lòng thử lại hoặc đăng nhập lại.");
    } finally {
      setBusy(false);
    }
  }

  function clearDateAndSearchFilters() {
    setSearchQuery("");
    setCheckInFrom("");
    setCheckInTo("");
    void loadPage(0, filter, "", "");
  }

  function signOut() {
    setToken("");
    setBookings(null);
    setNoteDrafts({});
    setMessage("");
  }

  if (!bookingAvailable) {
    return <p className="notice">Trang quản trị chưa được kết nối với Supabase.</p>;
  }

  if (!token) {
    return (
      <div className="detail-panel">
        <form className="booking-form" method="post" noValidate onSubmit={signIn} aria-busy={!formReady || busy}>
          <noscript><p>Hãy bật JavaScript để đăng nhập quản trị.</p></noscript>
          <div className="form-field">
            <label htmlFor="admin-email">Email quản trị</label>
            <input id="admin-email" name="email" type="email" autoComplete="username" disabled={!formReady} required />
          </div>
          <div className="form-field">
            <label htmlFor="admin-password">Mật khẩu</label>
            <input id="admin-password" name="password" type="password" autoComplete="current-password" disabled={!formReady} required />
          </div>
          <div className="actions">
            <button className="button" type="submit" disabled={!formReady || busy}>
              {!formReady ? "Đang tải…" : busy ? "Đang đăng nhập…" : "Đăng nhập"}
            </button>
          </div>
        </form>
        {message && <p className="notice" role="alert">{message}</p>}
      </div>
    );
  }

  const rawRows = bookings ?? [];
  const filteredRows = filterAdminBookings(rawRows, {
    query: searchQuery,
    checkInFrom,
    checkInTo,
  });
  const visibleRows = searchQuery.trim() ? filteredRows : filteredRows.slice(0, pageSize);

  return (
    <div className="admin-workspace">
      <aside className="admin-sidebar detail-panel" aria-label="Bộ lọc và tìm kiếm đơn đặt phòng">
        <div className="admin-toolbar-actions">
          <button type="button" className="hero-slider-btn" disabled={busy} onClick={() => loadPage(page)}>
            Làm mới
          </button>
          <button type="button" className="hero-slider-btn" disabled={busy} onClick={signOut}>
            Đăng xuất
          </button>
        </div>

        <div className="form-field">
          <label htmlFor="admin-search">Tìm nhanh (tên, SĐT, mã 32 ký tự)</label>
          <input
            id="admin-search"
            type="search"
            placeholder="Nhập tên, số liên hệ hoặc mã..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="admin-date-filters">
          <div className="form-field">
            <label htmlFor="admin-checkin-from">Nhận phòng từ ngày</label>
            <input
              id="admin-checkin-from"
              type="date"
              value={checkInFrom}
              onChange={(e) => {
                const next = e.target.value;
                setCheckInFrom(next);
                void loadPage(0, filter, next, checkInTo);
              }}
            />
          </div>
          <div className="form-field">
            <label htmlFor="admin-checkin-to">Đến ngày</label>
            <input
              id="admin-checkin-to"
              type="date"
              value={checkInTo}
              onChange={(e) => {
                const next = e.target.value;
                setCheckInTo(next);
                void loadPage(0, filter, checkInFrom, next);
              }}
            />
          </div>
        </div>

        {(searchQuery || checkInFrom || checkInTo) && (
          <button type="button" className="text-link" disabled={busy} onClick={clearDateAndSearchFilters}>
            Xóa bộ lọc tìm kiếm &amp; ngày
          </button>
        )}

        <div className="admin-status-filters" role="group" aria-label="Lọc theo trạng thái">
          {(["all", "pending", "confirmed", "completed", "cancelled"] as const).map((item) => (
            <button
              key={item}
              type="button"
              className="hero-slider-btn"
              aria-pressed={filter === item}
              disabled={busy}
              onClick={() => loadPage(0, item)}
            >
              {item === "all" ? "Tất cả" : bookingStatuses[item]}
            </button>
          ))}
        </div>
      </aside>

      <div className="admin-main">
        <div className="admin-top-bar">
          <p className="admin-count">Hiển thị {visibleRows.length} yêu cầu</p>
          <div className="admin-export-box">
            <label htmlFor="admin-csv-month" className="sr-only">Tháng xuất CSV</label>
            <input
              id="admin-csv-month"
              type="month"
              value={csvMonth}
              onChange={(e) => setCsvMonth(e.target.value)}
            />
            <button type="button" className="button" disabled={busy} onClick={exportMonthlyCsv}>
              Xuất CSV
            </button>
          </div>
        </div>

        {!hasInternalNotes && (
          <p className="notice">
            Cột ghi chú nội bộ chưa có trên Supabase. Chạy migration{" "}
            <code>supabase/migrations/20261208010000_add_booking_internal_notes.sql</code> để bật tính năng lưu ghi chú nội bộ.
          </p>
        )}

        {message && <p className="notice" role="alert">{message}</p>}

        <section aria-busy={busy} aria-label="Danh sách yêu cầu đặt phòng" className="admin-booking-list">
          {visibleRows.length === 0 && <p className="notice">Không có yêu cầu đặt phòng phù hợp bộ lọc.</p>}
          {visibleRows.map((booking) => {
            const draft = noteDrafts[booking.id] ?? booking.internal_notes ?? "";
            const noteChanged = draft.trim() !== (booking.internal_notes ?? "").trim();

            return (
              <article className="detail-panel admin-booking-card" key={booking.id}>
                <div className="admin-card-head">
                  <div>
                    <h2>{booking.full_name}</h2>
                    <p>{findRoom(booking.room_slug)?.name ?? booking.room_slug} · <strong>{bookingStatuses[booking.status]}</strong></p>
                  </div>
                  <button
                    type="button"
                    className="hero-slider-btn"
                    onClick={() => copyConfirmationTemplate(booking)}
                  >
                    {copiedId === booking.id ? "Đã sao chép tin nhắn" : "Sao chép tin nhắn xác nhận"}
                  </button>
                </div>

                <dl>
                  <div><dt>Liên hệ</dt><dd>{booking.contact}</dd></div>
                  <div><dt>Lưu trú</dt><dd>{displayBookingDate(booking.check_in)} đến {displayBookingDate(booking.check_out)}</dd></div>
                  <div><dt>Số khách</dt><dd>{booking.guests}</dd></div>
                  {booking.note && <div><dt>Ghi chú khách</dt><dd>{booking.note}</dd></div>}
                  <div><dt>Mã tra cứu</dt><dd>{booking.booking_code}</dd></div>
                </dl>

                {hasInternalNotes && (
                  <div className="admin-internal-note">
                    <div className="form-field">
                      <label htmlFor={`internal-note-${booking.id}`}>Ghi chú nội bộ (chỉ lễ tân thấy)</label>
                      <textarea
                        id={`internal-note-${booking.id}`}
                        rows={2}
                        maxLength={2000}
                        placeholder="Ví dụ: Đã gọi xác nhận cọc, ưu tiên phòng yên tĩnh..."
                        value={draft}
                        onChange={(e) => setNoteDrafts((prev) => ({ ...prev, [booking.id]: e.target.value }))}
                      />
                    </div>
                    <button
                      type="button"
                      className="hero-slider-btn"
                      disabled={busy || !noteChanged}
                      onClick={() => saveInternalNote(booking)}
                    >
                      Lưu ghi chú
                    </button>
                  </div>
                )}

                <div className="actions">
                  {bookingTransitions[booking.status].map((status) => (
                    <button
                      className="hero-slider-btn"
                      type="button"
                      disabled={busy}
                      key={status}
                      onClick={() => updateStatus(booking, status)}
                    >
                      {status === "confirmed" ? "Xác nhận" : status === "cancelled" ? "Hủy yêu cầu" : "Đánh dấu hoàn thành"}
                    </button>
                  ))}
                </div>
              </article>
            );
          })}
        </section>

        {!searchQuery.trim() && bookings && (page > 0 || bookings.length > pageSize) && (
          <div className="actions">
            <button className="hero-slider-btn" type="button" disabled={busy || page === 0} onClick={() => loadPage(page - 1)}>
              Trang trước
            </button>
            <span>Trang {page + 1}</span>
            <button className="hero-slider-btn" type="button" disabled={busy || bookings.length <= pageSize} onClick={() => loadPage(page + 1)}>
              Trang sau
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

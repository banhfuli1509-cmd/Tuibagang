"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { BookingHttpError, bookingApi, bookingAvailable } from "@/lib/booking-api";
import { bookingStatuses, bookingTransitions, displayBookingDate, type AdminBooking, type BookingStatus } from "@/lib/booking";
import { findRoom } from "@/lib/rooms";

const pageSize = 20;
const bookingsPath = "/rest/v1/tbgang_bookings";
const columns = "id,booking_code,room_slug,check_in,check_out,guests,status,full_name,contact,note";

const subscribeToHydration = () => () => {};

function signInErrorMessage(error: unknown) {
  if (error instanceof BookingHttpError) {
    if (error.code === "invalid_credentials") return "Email hoặc mật khẩu không đúng.";
    if (error.code === "email_not_confirmed") return "Email của tài khoản chưa được xác nhận.";
    if (error.status === 429) return "Có quá nhiều lần đăng nhập. Vui lòng đợi rồi thử lại.";
    return "Supabase chưa chấp nhận đăng nhập. Vui lòng thử lại sau.";
  }
  return "Chưa nhận được phản hồi đăng nhập. Kiểm tra kết nối rồi thử lại.";
}

async function fetchBookings(token: string, page: number) {
  const rows = await bookingApi<AdminBooking[]>(
    `${bookingsPath}?select=${columns}&order=created_at.desc,id.desc&limit=${pageSize + 1}&offset=${page * pageSize}`,
    { token },
  );
  if (!Array.isArray(rows)) throw new Error("Invalid booking list");
  return rows;
}

export function BookingAdmin() {
  const formReady = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const [token, setToken] = useState("");
  const [bookings, setBookings] = useState<AdminBooking[] | null>(null);
  const [page, setPage] = useState(0);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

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
      });
      if (!session?.access_token) throw new Error("Missing access token");

      phase = "permission";
      const allowed = await bookingApi<boolean>("/rest/v1/rpc/tbgang_is_booking_admin", {
        method: "POST",
        body: {},
        token: session.access_token,
      });
      if (allowed !== true) {
        setMessage("Tài khoản chưa được cấp quyền quản trị đặt phòng.");
        return;
      }

      phase = "bookings";
      setPage(0);
      setBookings(null);
      setToken(session.access_token);
      setBookings(await fetchBookings(session.access_token, 0));
    } catch (error) {
      if (phase === "credentials") setMessage(signInErrorMessage(error));
      if (phase === "permission") setMessage("Đã xác thực tài khoản nhưng chưa kiểm tra được quyền quản trị. Vui lòng thử lại.");
      if (phase === "bookings") setMessage("Đã đăng nhập nhưng chưa tải được danh sách. Bấm Làm mới để thử lại.");
    } finally {
      passwordField.value = "";
      setBusy(false);
    }
  }

  async function loadPage(nextPage: number) {
    setBusy(true);
    setMessage("");
    try {
      setBookings(await fetchBookings(token, nextPage));
      setPage(nextPage);
    } catch {
      setMessage("Chưa tải được danh sách. Hãy làm mới hoặc đăng nhập lại nếu phiên đã hết hạn.");
    } finally {
      setBusy(false);
    }
  }

  async function updateStatus(booking: AdminBooking, status: BookingStatus) {
    setBusy(true);
    setMessage("");
    try {
      const [updated] = await bookingApi<AdminBooking[]>(
        `${bookingsPath}?id=eq.${booking.id}&status=eq.${booking.status}&select=${columns}`,
        { method: "PATCH", body: { status }, token },
      );
      if (!updated) {
        setMessage("Yêu cầu đã thay đổi hoặc phiên đã hết hạn. Hãy làm mới danh sách.");
        return;
      }
      setBookings(current => current?.map(row => row.id === updated.id ? updated : row) ?? null);
    } catch {
      setMessage("Chưa cập nhật được trạng thái. Hãy làm mới danh sách hoặc đăng nhập lại.");
    } finally {
      setBusy(false);
    }
  }

  function signOut() {
    setToken("");
    setBookings(null);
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
          <div className="actions"><button className="button" type="submit" disabled={!formReady || busy}>{!formReady ? "Đang tải…" : busy ? "Đang đăng nhập…" : "Đăng nhập"}</button></div>
        </form>
        {message && <p className="notice" role="alert">{message}</p>}
      </div>
    );
  }

  return (
    <>
      <div className="actions">
        <button type="button" className="hero-slider-btn" disabled={busy} onClick={() => loadPage(page)}>Làm mới</button>
        <button type="button" className="hero-slider-btn" disabled={busy} onClick={signOut}>Đăng xuất</button>
      </div>
      {message && <p className="notice" role="alert">{message}</p>}
      <section aria-busy={busy} aria-label="Danh sách yêu cầu đặt phòng">
        {bookings?.length === 0 && <p>Chưa có yêu cầu đặt phòng trên trang này.</p>}
        {bookings?.slice(0, pageSize).map(booking => (
          <article className="detail-panel" key={booking.id}>
            <h2>{booking.full_name}</h2>
            <p>{findRoom(booking.room_slug)?.name ?? booking.room_slug} · {bookingStatuses[booking.status]}</p>
            <dl>
              <div><dt>Liên hệ</dt><dd>{booking.contact}</dd></div>
              <div><dt>Lưu trú</dt><dd>{displayBookingDate(booking.check_in)} đến {displayBookingDate(booking.check_out)}</dd></div>
              <div><dt>Số khách</dt><dd>{booking.guests}</dd></div>
              {booking.note && <div><dt>Ghi chú</dt><dd>{booking.note}</dd></div>}
              <div><dt>Mã tra cứu</dt><dd>{booking.booking_code}</dd></div>
            </dl>
            <div className="actions">
              {bookingTransitions[booking.status].map(status => (
                <button className="hero-slider-btn" type="button" disabled={busy} key={status} onClick={() => updateStatus(booking, status)}>
                  {status === "confirmed" ? "Xác nhận" : status === "cancelled" ? "Hủy yêu cầu" : "Đánh dấu hoàn thành"}
                </button>
              ))}
            </div>
          </article>
        ))}
      </section>
      {bookings && (page > 0 || bookings.length > pageSize) && (
        <div className="actions">
          <button className="hero-slider-btn" type="button" disabled={busy || page === 0} onClick={() => loadPage(page - 1)}>Trang trước</button>
          <span>Trang {page + 1}</span>
          <button className="hero-slider-btn" type="button" disabled={busy || bookings.length <= pageSize} onClick={() => loadPage(page + 1)}>Trang sau</button>
        </div>
      )}
    </>
  );
}

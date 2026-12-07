"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { bookingApi, bookingAvailable } from "@/lib/booking-api";
import {
  bookingStatuses,
  displayBookingDate,
  isBookingReceipt,
  type BookingReceipt,
} from "@/lib/booking";
import { hotel } from "@/lib/hotel";
import { findRoom } from "@/lib/rooms";

export function LookupForm() {
  const searchParams = useSearchParams();
  const initialCode = searchParams.get("code") ?? "";
  const [codeInput, setCodeInput] = useState(initialCode);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function lookup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const code = codeInput.trim();
    if (loading) return;
    setReceipt(null);
    setMessage("");
    if (!/^[a-f0-9]{32}$/i.test(code)) {
      setMessage("Kiểm tra lại mã tra cứu gồm 32 ký tự được cấp khi gửi yêu cầu.");
      return;
    }
    setLoading(true);
    try {
      const [match] = await bookingApi<BookingReceipt[]>("/rest/v1/rpc/tbgang_lookup_booking", {
        method: "POST",
        body: { p_code: code },
        validate: (data): data is BookingReceipt[] =>
          Array.isArray(data) && data.every(isBookingReceipt),
      });
      if (match) setReceipt(match);
      else setMessage("Không tìm thấy yêu cầu. Kiểm tra lại mã tra cứu hoặc liên hệ lễ tân.");
    } catch {
      setMessage("Chưa thể tra cứu lúc này. Vui lòng thử lại hoặc liên hệ lễ tân.");
    } finally {
      setLoading(false);
    }
  }

  if (!bookingAvailable) {
    return <p>Tra cứu trực tuyến chưa được kết nối. Vui lòng gọi <a href={hotel.phoneHref}>{hotel.phone}</a> để được hỗ trợ.</p>;
  }

  return (
    <>
      <form className="booking-form" onSubmit={lookup}>
        <div className="form-field">
          <label htmlFor="booking-code">Mã tra cứu</label>
          <input id="booking-code" name="code" required maxLength={40} autoComplete="off" spellCheck={false} value={codeInput} onChange={(e) => setCodeInput(e.target.value)} />
        </div>
        <div className="actions"><button type="submit" className="button" disabled={loading}>Tra cứu</button></div>
      </form>
      {message && <p className="notice" role="alert">{message}</p>}
      <div aria-live="polite" aria-busy={loading}>
        {loading && <p>Đang tra cứu…</p>}
        {receipt && (
          <div className="notice">
            <h2>{bookingStatuses[receipt.status]}</h2>
            <dl>
              <div><dt>Hạng phòng</dt><dd>{findRoom(receipt.room_slug)?.name ?? receipt.room_slug}</dd></div>
              <div><dt>Ngày nhận phòng</dt><dd>{displayBookingDate(receipt.check_in)}</dd></div>
              <div><dt>Ngày trả phòng</dt><dd>{displayBookingDate(receipt.check_out)}</dd></div>
              <div><dt>Số khách</dt><dd>{receipt.guests}</dd></div>
            </dl>
          </div>
        )}
      </div>
    </>
  );
}

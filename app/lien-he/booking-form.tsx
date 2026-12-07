"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { hotel } from "@/lib/hotel";
import { rooms } from "@/lib/rooms";

const bookingEndpoint = process.env.NEXT_PUBLIC_BOOKING_ENDPOINT ?? "";

type SubmitState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "error"; message: string }
  | { kind: "sent"; message: string }
  | { kind: "manual"; summary: string; copied: boolean };

export function BookingForm() {
  const searchParams = useSearchParams();
  const requestedSlug = searchParams.get("phong");
  const initialRoom = rooms.some((r) => r.slug === requestedSlug)
    ? (requestedSlug as string)
    : rooms[0].slug;

  const [fullName, setFullName] = useState("");
  const [contact, setContact] = useState("");
  const [roomSlug, setRoomSlug] = useState(initialRoom);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<SubmitState>({ kind: "idle" });

  const selectedRoomName =
    rooms.find((r) => r.slug === roomSlug)?.name ?? rooms[0].name;

  const buildSummary = () =>
    [
      `Yêu cầu đặt phòng — ${hotel.name}`,
      `Khách: ${fullName.trim()}`,
      `Liên hệ: ${contact.trim()}`,
      `Hạng phòng: ${selectedRoomName}`,
      `Nhận phòng: ${checkIn} | Trả phòng: ${checkOut}`,
      `Số khách: ${guests}`,
      note.trim() ? `Ghi chú: ${note.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!fullName.trim() || !contact.trim() || !checkIn || !checkOut) {
      setStatus({
        kind: "error",
        message: "Vui lòng điền họ tên, thông tin liên hệ và ngày nhận/trả phòng.",
      });
      return;
    }

    if (checkOut <= checkIn) {
      setStatus({
        kind: "error",
        message: "Ngày trả phòng cần sau ngày nhận phòng ít nhất 1 đêm.",
      });
      return;
    }

    if (!bookingEndpoint) {
      setStatus({
        kind: "manual",
        summary: buildSummary(),
        copied: false,
      });
      return;
    }

    setStatus({ kind: "submitting" });
    try {
      const response = await fetch(bookingEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          fullName: fullName.trim(),
          contact: contact.trim(),
          room: selectedRoomName,
          roomSlug,
          checkIn,
          checkOut,
          guests: Number(guests),
          note: note.trim(),
        }),
      });

      if (!response.ok) {
        setStatus({
          kind: "error",
          message: `Chưa gửi được yêu cầu tới lễ tân (mã ${response.status}). Vui lòng gọi ${hotel.phone}.`,
        });
        return;
      }

      setStatus({
        kind: "sent",
        message: "Đã gửi yêu cầu tới lễ tân. Nhân viên sẽ liên hệ lại để xác nhận phòng trống và giá theo ngày.",
      });
    } catch {
      setStatus({
        kind: "error",
        message: `Không kết nối được dịch vụ gửi yêu cầu. Vui lòng gọi trực tiếp ${hotel.phone}.`,
      });
    }
  };

  const handleCopySummary = async (summary: string) => {
    try {
      await navigator.clipboard.writeText(summary);
      setStatus({ kind: "manual", summary, copied: true });
    } catch {
      setStatus({
        kind: "error",
        message: `Không sao chép tự động được. Vui lòng gọi ${hotel.phone} hoặc nhắn qua Facebook.`,
      });
    }
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="booking-name">Họ và tên</label>
          <input
            id="booking-name"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Ví dụ: Nguyễn Minh Anh"
          />
        </div>
        <div className="form-field">
          <label htmlFor="booking-contact">Số điện thoại hoặc Email</label>
          <input
            id="booking-contact"
            name="contact"
            type="text"
            autoComplete="tel"
            required
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="09xx xxx xxx hoặc email"
          />
        </div>
        <div className="form-field">
          <label htmlFor="booking-room">Hạng phòng</label>
          <select
            id="booking-room"
            name="roomSlug"
            value={roomSlug}
            onChange={(e) => setRoomSlug(e.target.value)}
          >
            {rooms.map((room) => (
              <option key={room.slug} value={room.slug}>
                {room.name}
              </option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="booking-guests">Số khách</label>
          <select
            id="booking-guests"
            name="guests"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
          >
            <option value="1">1 khách</option>
            <option value="2">2 khách</option>
            <option value="3">3 khách</option>
            <option value="4">4 khách</option>
            <option value="5">5 khách</option>
            <option value="6">6 khách</option>
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="booking-checkin">Ngày nhận phòng</label>
          <input
            id="booking-checkin"
            name="checkIn"
            type="date"
            required
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="booking-checkout">Ngày trả phòng</label>
          <input
            id="booking-checkout"
            name="checkOut"
            type="date"
            required
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
          />
        </div>
      </div>

      <div className="form-field form-field-full">
        <label htmlFor="booking-note">Ghi chú thêm (không bắt buộc)</label>
        <textarea
          id="booking-note"
          name="note"
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Giờ dự kiến nhận phòng, yêu cầu tầng hoặc giường..."
        />
      </div>

      <div className="actions">
        <button
          className="button"
          type="submit"
          disabled={status.kind === "submitting"}
        >
          {status.kind === "submitting" ? "Đang gửi..." : "Tạo yêu cầu đặt phòng"}
        </button>
        <a className="text-link" href={hotel.phoneHref}>
          Hoặc gọi {hotel.phone}
        </a>
      </div>

      {status.kind === "error" && (
        <p className="notice form-feedback-error" role="alert">
          {status.message}
        </p>
      )}

      {status.kind === "sent" && (
        <p className="notice" role="status">
          {status.message}
        </p>
      )}

      {status.kind === "manual" && (
        <div className="notice" role="status">
          <p>
            Biểu mẫu chưa kết nối máy chủ gửi email lễ tân trên bản tĩnh. Bạn có
            thể sao chép nội dung bên dưới để gửi qua Facebook chính thức hoặc gọi{" "}
            <a className="text-link" href={hotel.phoneHref}>
              {hotel.phone}
            </a>
            .
          </p>
          <pre className="booking-summary-preview">{status.summary}</pre>
          <div className="actions">
            <button
              type="button"
              className="hero-slider-btn"
              onClick={() => handleCopySummary(status.summary)}
            >
              {status.copied ? "Đã sao chép nội dung" : "Sao chép nội dung yêu cầu"}
            </button>
            <a className="text-link" href={hotel.facebook}>
              Nhắn qua Facebook chính thức
            </a>
          </div>
        </div>
      )}
    </form>
  );
}

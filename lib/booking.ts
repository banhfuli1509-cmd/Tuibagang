export const bookingStatuses = {
  pending: "Chờ lễ tân xác nhận",
  confirmed: "Đã xác nhận",
  completed: "Hoàn thành",
  cancelled: "Đã hủy",
} as const;

export type BookingStatus = keyof typeof bookingStatuses;

export type BookingInput = {
  fullName: string;
  contact: string;
  roomSlug: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  note: string;
};

export type BookingReceipt = {
  booking_code: string;
  room_slug: string;
  check_in: string;
  check_out: string;
  guests: number;
  status: BookingStatus;
};

export type AdminBooking = BookingReceipt & {
  id: string;
  full_name: string;
  contact: string;
  note: string | null;
  internal_notes?: string | null;
};

export type ValidationResult<T> =
  | { ok: true; data: T }
  | { ok: false; code: "VALIDATION_ERROR"; message: string };

export const bookingTransitions: Record<BookingStatus, BookingStatus[]> = {
  pending: ["confirmed", "cancelled"],
  confirmed: ["completed", "cancelled"],
  completed: [],
  cancelled: [],
};

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const BOOKING_CODE_RE = /^[a-f0-9]{32}$/i;
const ALLOWED_ROOM_SLUGS = new Set(["deluxe", "deluxe-triple", "family-room"]);

export function displayBookingDate(date: string) {
  return date.split("-").reverse().join("/");
}

export function vietnamDateOffset(days: number, now = new Date()) {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Ho_Chi_Minh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const todayStr = formatter.format(now);
  return addBookingDays(todayStr, days);
}

export function addBookingDays(dateStr: string, days: number) {
  const [year, month, day] = dateStr.split("-").map(Number);
  const utc = new Date(Date.UTC(year, month - 1, day + days));
  return utc.toISOString().slice(0, 10);
}

export function validateBookingInput(
  input: BookingInput,
  minCheckInDate = vietnamDateOffset(1),
): ValidationResult<BookingInput> {
  const fullName = input.fullName.trim();
  const contact = input.contact.trim();
  const note = input.note.trim();

  if (!fullName || !contact || !input.checkIn || !input.checkOut) {
    return {
      ok: false,
      code: "VALIDATION_ERROR",
      message: "Vui lòng điền họ tên, thông tin liên hệ và ngày nhận/trả phòng.",
    };
  }

  if (fullName.length > 120 || contact.length > 160 || note.length > 1000) {
    return {
      ok: false,
      code: "VALIDATION_ERROR",
      message: "Thông tin nhập vượt quá độ dài cho phép.",
    };
  }

  if (!ALLOWED_ROOM_SLUGS.has(input.roomSlug)) {
    return {
      ok: false,
      code: "VALIDATION_ERROR",
      message: "Hạng phòng không hợp lệ.",
    };
  }

  if (!ISO_DATE_RE.test(input.checkIn) || !ISO_DATE_RE.test(input.checkOut)) {
    return {
      ok: false,
      code: "VALIDATION_ERROR",
      message: "Định dạng ngày nhận/trả phòng không hợp lệ.",
    };
  }

  if (input.checkIn < minCheckInDate) {
    return {
      ok: false,
      code: "VALIDATION_ERROR",
      message: "Ngày nhận phòng bắt đầu từ ngày mai.",
    };
  }

  if (input.checkOut <= input.checkIn) {
    return {
      ok: false,
      code: "VALIDATION_ERROR",
      message: "Ngày trả phòng cần sau ngày nhận phòng ít nhất 1 đêm.",
    };
  }

  if (!Number.isInteger(input.guests) || input.guests < 1 || input.guests > 6) {
    return {
      ok: false,
      code: "VALIDATION_ERROR",
      message: "Số khách hợp lệ từ 1 đến 6.",
    };
  }

  return {
    ok: true,
    data: {
      fullName,
      contact,
      roomSlug: input.roomSlug,
      checkIn: input.checkIn,
      checkOut: input.checkOut,
      guests: input.guests,
      note,
    },
  };
}

export function isBookingReceipt(value: unknown): value is BookingReceipt {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.booking_code === "string" &&
    BOOKING_CODE_RE.test(v.booking_code) &&
    typeof v.room_slug === "string" &&
    ALLOWED_ROOM_SLUGS.has(v.room_slug) &&
    typeof v.check_in === "string" &&
    ISO_DATE_RE.test(v.check_in) &&
    typeof v.check_out === "string" &&
    ISO_DATE_RE.test(v.check_out) &&
    typeof v.guests === "number" &&
    Number.isInteger(v.guests) &&
    typeof v.status === "string" &&
    v.status in bookingStatuses
  );
}

export function isAdminBooking(value: unknown): value is AdminBooking {
  if (!isBookingReceipt(value)) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.id === "string" &&
    v.id.length > 0 &&
    typeof v.full_name === "string" &&
    typeof v.contact === "string" &&
    (v.note === null || typeof v.note === "string") &&
    (v.internal_notes === undefined || v.internal_notes === null || typeof v.internal_notes === "string")
  );
}

export type AdminBookingFilters = {
  query?: string;
  checkInFrom?: string;
  checkInTo?: string;
};

/** Lọc danh sách đơn đặt phòng theo từ khóa (tên, liên hệ, mã 32 ký tự) và khoảng ngày check-in. */
export function filterAdminBookings(
  rows: readonly AdminBooking[],
  filters: AdminBookingFilters,
): AdminBooking[] {
  const q = filters.query?.trim().toLowerCase() ?? "";
  const from = filters.checkInFrom?.trim() ?? "";
  const to = filters.checkInTo?.trim() ?? "";

  return rows.filter((row) => {
    if (from && row.check_in < from) return false;
    if (to && row.check_in > to) return false;
    if (!q) return true;

    return (
      row.full_name.toLowerCase().includes(q) ||
      row.contact.toLowerCase().includes(q) ||
      row.booking_code.toLowerCase().includes(q)
    );
  });
}

/** Tạo mẫu tin nhắn xác nhận gửi lại khách qua Zalo/SMS từ thông tin đơn đặt phòng. */
export function buildConfirmationMessage(
  booking: AdminBooking,
  roomName: string,
  hotelInfo: { name: string; address: string; phone: string },
): string {
  return [
    `[${hotelInfo.name}] Xác nhận yêu cầu đặt phòng`,
    `Khách hàng: ${booking.full_name}`,
    `Hạng phòng: ${roomName}`,
    `Nhận phòng: ${displayBookingDate(booking.check_in)} | Trả phòng: ${displayBookingDate(booking.check_out)}`,
    `Số khách: ${booking.guests}`,
    `Mã tra cứu: ${booking.booking_code}`,
    `Địa chỉ: ${hotelInfo.address}`,
    `Hotline hỗ trợ: ${hotelInfo.phone}`,
  ].join("\n");
}

function escapeCsvCell(raw: string | number | null | undefined): string {
  const str = raw === null || raw === undefined ? "" : String(raw);
  // Ngăn Excel/Sheets thực thi công thức khi giá trị bắt đầu bằng ký tự đặc biệt.
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}

/** Xuất danh sách đơn đặt phòng sang chuỗi CSV chuẩn UTF-8 BOM để mở đúng tiếng Việt trên Excel. */
export function buildBookingsCsv(
  rows: readonly AdminBooking[],
  getRoomName: (slug: string) => string,
): string {
  const header = [
    "Mã tra cứu",
    "Khách hàng",
    "Liên hệ",
    "Hạng phòng",
    "Nhận phòng",
    "Trả phòng",
    "Số khách",
    "Trạng thái",
    "Ghi chú khách",
    "Ghi chú nội bộ",
  ];

  const lines = rows.map((row) => [
    row.booking_code,
    row.full_name,
    row.contact,
    getRoomName(row.room_slug),
    row.check_in,
    row.check_out,
    row.guests,
    bookingStatuses[row.status],
    row.note ?? "",
    row.internal_notes ?? "",
  ].map(escapeCsvCell).join(","));

  return `\uFEFF${[header.map(escapeCsvCell).join(","), ...lines].join("\r\n")}`;
}

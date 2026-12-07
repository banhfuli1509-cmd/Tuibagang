export const bookingStatuses = {
  pending: "Chờ lễ tân xác nhận",
  confirmed: "Đã xác nhận",
  completed: "Hoàn thành",
  cancelled: "Đã hủy",
} as const;

export type BookingStatus = keyof typeof bookingStatuses;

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
};

export const bookingTransitions: Record<BookingStatus, BookingStatus[]> = {
  pending: ["confirmed", "cancelled"],
  confirmed: ["completed", "cancelled"],
  completed: [],
  cancelled: [],
};

export function displayBookingDate(date: string) {
  return date.split("-").reverse().join("/");
}

export function vietnamDateOffset(days: number) {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Ho_Chi_Minh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const todayStr = formatter.format(new Date());
  return addBookingDays(todayStr, days);
}

export function addBookingDays(dateStr: string, days: number) {
  const [year, month, day] = dateStr.split("-").map(Number);
  const utc = new Date(Date.UTC(year, month - 1, day + days));
  return utc.toISOString().slice(0, 10);
}

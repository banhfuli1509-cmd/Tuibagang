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

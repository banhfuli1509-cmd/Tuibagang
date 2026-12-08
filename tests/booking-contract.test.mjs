import test from "node:test";
import assert from "node:assert/strict";
import {
  addBookingDays,
  bookingTransitions,
  buildBookingsCsv,
  buildConfirmationMessage,
  displayBookingDate,
  filterAdminBookings,
  isAdminBooking,
  isBookingReceipt,
  validateBookingInput,
  vietnamDateOffset,
} from "../lib/booking.ts";
import { mapHttpStatusToErrorCode } from "../lib/booking-api.ts";

test("addBookingDays handles month and year boundaries", () => {
  assert.equal(addBookingDays("2026-12-31", 1), "2027-01-01");
  assert.equal(addBookingDays("2026-02-28", 1), "2026-03-01");
  assert.equal(displayBookingDate("2026-12-09"), "09/12/2026");
});

test("vietnamDateOffset returns tomorrow >= today in Asia/Ho_Chi_Minh", () => {
  const fixedNow = new Date("2026-12-08T17:30:00Z"); // 2026-12-09 00:30 VN
  assert.equal(vietnamDateOffset(0, fixedNow), "2026-12-09");
  assert.equal(vietnamDateOffset(1, fixedNow), "2026-12-10");
});

test("validateBookingInput enforces boundary rules", () => {
  const minCheckIn = "2026-12-09";

  const missing = validateBookingInput(
    {
      fullName: "   ",
      contact: "0909123456",
      roomSlug: "phong-doi",
      checkIn: "2026-12-09",
      checkOut: "2026-12-10",
      guests: 2,
      note: "",
    },
    minCheckIn,
  );
  assert.equal(missing.ok, false);

  const pastCheckIn = validateBookingInput(
    {
      fullName: "Nguyễn An",
      contact: "0909123456",
      roomSlug: "phong-doi",
      checkIn: "2026-12-08",
      checkOut: "2026-12-10",
      guests: 2,
      note: "",
    },
    minCheckIn,
  );
  assert.equal(pastCheckIn.ok, false);

  const sameDayOut = validateBookingInput(
    {
      fullName: "Nguyễn An",
      contact: "0909123456",
      roomSlug: "phong-gia-dinh",
      checkIn: "2026-12-09",
      checkOut: "2026-12-09",
      guests: 2,
      note: "",
    },
    minCheckIn,
  );
  assert.equal(sameDayOut.ok, false);

  const valid = validateBookingInput(
    {
      fullName: "  Nguyễn An  ",
      contact: " 0909123456 ",
      roomSlug: "phong-gia-dinh",
      checkIn: "2026-12-09",
      checkOut: "2026-12-11",
      guests: 4,
      note: "  Đến trưa  ",
    },
    minCheckIn,
  );
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.data.fullName, "Nguyễn An");
    assert.equal(valid.data.note, "Đến trưa");
  }
});

test("isBookingReceipt validates external API payload shape", () => {
  const validReceipt = {
    booking_code: "0123456789abcdef0123456789abcdef",
    room_slug: "phong-doi",
    check_in: "2026-12-09",
    check_out: "2026-12-10",
    guests: 2,
    status: "pending",
  };
  assert.equal(isBookingReceipt(validReceipt), true);
  assert.equal(isBookingReceipt({ ...validReceipt, booking_code: "short" }), false);
  assert.equal(isBookingReceipt({ ...validReceipt, room_slug: "unknown" }), false);
  assert.equal(isBookingReceipt({ ...validReceipt, status: "hacked" }), false);
  assert.equal(isBookingReceipt(null), false);

  const validAdmin = {
    ...validReceipt,
    id: "11111111-1111-1111-1111-111111111111",
    full_name: "Nguyễn An",
    contact: "0909123456",
    note: null,
  };
  assert.equal(isAdminBooking(validAdmin), true);
  assert.equal(isAdminBooking({ ...validAdmin, internal_notes: "Khách tới tối" }), true);
  assert.equal(isAdminBooking({ ...validAdmin, internal_notes: null }), true);
  assert.equal(isAdminBooking({ ...validAdmin, internal_notes: 123 }), false);
  assert.equal(isAdminBooking({ ...validAdmin, id: "" }), false);
});

test("filterAdminBookings, buildConfirmationMessage, and buildBookingsCsv handle admin operations", () => {
  const rows = [
    {
      id: "1",
      booking_code: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      room_slug: "phong-doi",
      check_in: "2026-12-10",
      check_out: "2026-12-12",
      guests: 2,
      status: "pending",
      full_name: "Trần Minh",
      contact: "0912345678",
      note: "Cần phòng yên tĩnh",
      internal_notes: "Ưu tiên tầng 2",
    },
    {
      id: "2",
      booking_code: "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
      room_slug: "phong-gia-dinh",
      check_in: "2026-12-20",
      check_out: "2026-12-22",
      guests: 4,
      status: "confirmed",
      full_name: "=SUM(A1)",
      contact: "0988777666",
      note: null,
      internal_notes: "Đã gọi \"xác nhận\", đặt cọc",
    },
  ];

  assert.equal(filterAdminBookings(rows, { query: "0912" }).length, 1);
  assert.equal(filterAdminBookings(rows, { query: "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb" }).length, 1);
  assert.equal(filterAdminBookings(rows, { checkInFrom: "2026-12-15", checkInTo: "2026-12-25" }).length, 1);

  const sms = buildConfirmationMessage(rows[0], "Phòng đôi", {
    name: "Túi Ba Gang Central Hotel",
    address: "63A–63B đường Ba Tháng Hai",
    phone: "02633 837 837",
  });
  assert.match(sms, /Trần Minh/);
  assert.match(sms, /10\/12\/2026/);
  assert.match(sms, /aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa/);

  const csv = buildBookingsCsv(rows, slug => (slug === "phong-doi" ? "Phòng đôi" : "Deluxe Family Room"));
  assert.equal(csv.startsWith("\uFEFF"), true);
  assert.match(csv, /"'=SUM\(A1\)"/);
  assert.match(csv, /"Đã gọi ""xác nhận"", đặt cọc"/);
});

test("bookingTransitions and HTTP error mapping match contract", () => {
  assert.deepEqual(bookingTransitions.pending, ["confirmed", "cancelled"]);
  assert.deepEqual(bookingTransitions.confirmed, ["completed", "cancelled"]);
  assert.deepEqual(bookingTransitions.completed, []);
  assert.deepEqual(bookingTransitions.cancelled, []);

  assert.equal(mapHttpStatusToErrorCode(401), "UNAUTHORIZED");
  assert.equal(mapHttpStatusToErrorCode(409), "CONFLICT");
  assert.equal(mapHttpStatusToErrorCode(422), "BAD_REQUEST");
  assert.equal(mapHttpStatusToErrorCode(500), "SERVER_ERROR");
});

test("bookingApi preserves a Supabase Auth error code alongside the HTTP status", async (t) => {
  const previousUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const previousKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  process.env.NEXT_PUBLIC_SUPABASE_URL = "https://booking.test.invalid";
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = "sb_publishable_test";
  t.after(() => {
    if (previousUrl === undefined) delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    else process.env.NEXT_PUBLIC_SUPABASE_URL = previousUrl;
    if (previousKey === undefined) delete process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    else process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = previousKey;
  });

  const { bookingApi, BookingApiError } = await import("../lib/booking-api.ts?auth-contract");
  t.mock.method(globalThis, "fetch", async () => Response.json(
    { error_code: "invalid_credentials" },
    { status: 400 },
  ));

  await assert.rejects(
    bookingApi("/auth/v1/token?grant_type=password", { method: "POST" }),
    error => error instanceof BookingApiError && error.status === 400 &&
      error.code === "BAD_REQUEST" && error.providerCode === "invalid_credentials",
  );
});

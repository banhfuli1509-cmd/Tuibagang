import type { Metadata } from "next";
import { BookingAdmin } from "./booking-admin";

export const metadata: Metadata = {
  title: "Quản trị đặt phòng",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <section className="site-width inner-page">
      <h1>Quản trị đặt phòng</h1>
      <BookingAdmin />
    </section>
  );
}

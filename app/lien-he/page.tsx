import type { Metadata } from "next";
import { Suspense } from "react";
import { hotel } from "@/lib/hotel";
import { buildLocaleAlternates } from "@/lib/i18n";
import { BookingForm } from "./booking-form";

export const metadata: Metadata = {
  title: "Liên hệ và đặt phòng",
  description: "Địa chỉ và hotline đặt phòng trực tiếp của Túi Ba Gang Central Hotel tại trung tâm Đà Lạt.",
  alternates: buildLocaleAlternates("root", "lien-he"),
};

export default function ContactPage() {
  return (
    <section className="site-width inner-page">
      <p className="eyebrow">Đặt phòng trực tiếp</p>
      <h1>Liên hệ khách sạn</h1>
      <div className="contact-grid">
        <div className="detail-panel">
          <h2>{hotel.name}</h2>
          <address>{hotel.address}</address>
          <div className="actions">
            <a className="button" href={hotel.bookingPhoneHref}>Booking: {hotel.bookingPhone}</a>
            <a className="text-link" href={hotel.phoneHref}>Lễ tân: {hotel.phone}</a>
            <a className="text-link" href={hotel.facebook}>Facebook chính thức <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="detail-panel" id="yeu-cau-dat-phong">
          <h2>Yêu cầu đặt phòng</h2>
          <p>Điền thông tin lưu trú dự kiến hoặc gọi trực tiếp lễ tân để hỏi phòng trống và giá theo ngày.</p>
          <Suspense fallback={<p>Đang tải biểu mẫu yêu cầu đặt phòng...</p>}>
            <BookingForm />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

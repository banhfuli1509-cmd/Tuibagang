import type { Metadata } from "next";
import { hotel } from "@/lib/hotel";

export const metadata: Metadata = {
  title: "Liên hệ và đặt phòng",
  description: "Địa chỉ và hotline đặt phòng trực tiếp của Túi Ba Gang Central Hotel tại trung tâm Đà Lạt.",
  alternates: { canonical: `${hotel.url}lien-he/` },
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
          <a className="text-link" href={hotel.facebook}>Facebook chính thức <span aria-hidden="true">↗</span></a>
        </div>
        <div className="detail-panel" id="yeu-cau-dat-phong">
          <h2>Yêu cầu đặt phòng</h2>
          <p>Gọi lễ tân để hỏi phòng trống và giá cho ngày bạn dự định đến.</p>
          <a className="button" href={hotel.phoneHref}>{hotel.phone}</a>
        </div>
      </div>
    </section>
  );
}

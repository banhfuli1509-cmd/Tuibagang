import type { Metadata } from "next";
import Link from "next/link";
import { hotel } from "@/lib/hotel";

export const metadata: Metadata = {
  title: "Tiện nghi",
  description: "Liên hệ Túi Ba Gang Central Hotel để xác nhận tiện nghi theo hạng phòng và ngày lưu trú.",
  alternates: { canonical: `${hotel.url}tien-nghi/` },
};

export default function AmenitiesPage() {
  return (
    <section className="site-width inner-page">
      <h1>Tiện nghi</h1>
      <p className="lede">Hỏi lễ tân về các tiện nghi bạn cần cho chuyến đi.</p>
      <ul className="room-grid">
        <li className="room-card"><h2>Trong phòng</h2><p>Hỏi về Wi-Fi, loại giường và trang thiết bị theo hạng phòng.</p></li>
        <li className="room-card"><h2>Trong thời gian lưu trú</h2><p>Xác nhận giờ lễ tân, bữa sáng và chỗ đỗ xe trước ngày đến.</p></li>
      </ul>
      <div className="actions">
        <a className="button" href={hotel.phoneHref}>Gọi lễ tân</a>
        <Link className="text-link" href="/lien-he#yeu-cau-dat-phong">Gửi yêu cầu đặt phòng</Link>
      </div>
    </section>
  );
}

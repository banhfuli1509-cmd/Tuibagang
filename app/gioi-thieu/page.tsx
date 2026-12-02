import type { Metadata } from "next";
import Link from "next/link";
import { hotel } from "@/lib/hotel";

export const metadata: Metadata = {
  title: "Giới thiệu",
  description: "Tìm hiểu vị trí Túi Ba Gang Central Hotel, gần chợ Đà Lạt và Hồ Xuân Hương.",
  alternates: { canonical: `${hotel.url}gioi-thieu/` },
};

export default function AboutPage() {
  return (
    <section className="site-width inner-page">
      <p className="eyebrow">Giới thiệu khách sạn</p>
      <h1>Ở giữa phố, gần những nơi bạn muốn đến</h1>
      <p className="lede">Túi Ba Gang Central Hotel nằm trên đường Ba Tháng Hai, cách chợ Đà Lạt 400 m, khoảng 6 phút đi bộ theo Google Maps. Từ khách sạn, bạn có thể đi bộ đến khu Hòa Bình và Hồ Xuân Hương.</p>
      <div className="detail-panel">
        <h2>Địa chỉ khách sạn</h2>
        <p>{hotel.address}</p>
        <Link className="text-link" href="/lien-he">Thông tin liên hệ <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  );
}

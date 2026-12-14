import type { Metadata } from "next";
import Link from "next/link";
import { hotel } from "@/lib/hotel";

export const metadata: Metadata = {
  title: "Giới thiệu",
  description: "Tìm hiểu vị trí, hạng phòng và kênh liên hệ trực tiếp của Túi Ba Gang Central Hotel tại trung tâm Đà Lạt.",
  alternates: { canonical: `${hotel.url}gioi-thieu/` },
};

export default function AboutPage() {
  return (
    <section className="site-width inner-page">
      <p className="eyebrow">Giới thiệu khách sạn</p>
      <h1>Ở giữa phố, gần những nơi bạn muốn đến</h1>
      <p className="lede">Túi Ba Gang Central Hotel nằm trên đường Ba Tháng Hai, cách chợ Đà Lạt 400 m, khoảng 6 phút đi bộ theo Google Maps. Từ khách sạn, bạn có thể đi bộ đến khu Hòa Bình và Hồ Xuân Hương.</p>
      <div className="contact-grid">
        <div className="detail-panel">
          <h2>Địa chỉ &amp; liên hệ trực tiếp</h2>
          <p>{hotel.address}</p>
          <dl>
            <div>
              <dt>Hotline đặt phòng</dt>
              <dd><a href={hotel.phoneHref}>{hotel.phone}</a></dd>
            </div>
            <div>
              <dt>Kênh chính thức</dt>
              <dd><a href={hotel.facebook}>Fanpage hỗ trợ khách hàng 24/7</a></dd>
            </div>
          </dl>
          <div className="actions">
            <Link className="text-link" href="/lien-he">Thông tin liên hệ &amp; đặt phòng</Link>
          </div>
        </div>
        <div className="detail-panel">
          <h2>Lưu trú &amp; hình ảnh</h2>
          <p>Khách sạn có các hạng phòng Deluxe, Deluxe Triple và Family Room, phù hợp cho cặp đôi, gia đình và nhóm nhỏ.</p>
          <div className="actions">
            <Link className="text-link" href="/phong">Xem hạng phòng</Link>
            <Link className="text-link" href="/thu-vien">Xem thư viện ảnh</Link>
            <a className="text-link" href={hotel.reviews}>Đọc đánh giá trên Google</a>
          </div>
        </div>
      </div>
    </section>
  );
}

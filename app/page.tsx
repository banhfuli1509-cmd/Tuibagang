import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { hotel } from "@/lib/hotel";
import { JsonLd } from "./json-ld";
import { RoomCards } from "./room-cards";

export const metadata: Metadata = { alternates: { canonical: hotel.url } };

export default function HomePage() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": ["Hotel", "LocalBusiness"],
        "@id": `${hotel.url}#hotel`, name: hotel.name, url: hotel.url,
        telephone: hotel.phone, hasMap: hotel.maps, sameAs: [hotel.facebook],
        address: {
          "@type": "PostalAddress", streetAddress: "63A–63B đường Ba Tháng Hai",
          addressLocality: "Phường Xuân Hương, Đà Lạt", addressRegion: "Lâm Đồng", addressCountry: "VN",
        },
      }} />
      <section className="site-width hero">
        <div className="hero-copy">
          <h1>{hotel.name}</h1>
          <p className="lede">Khách sạn trung tâm Đà Lạt – Cách chợ chỉ vài phút đi bộ.</p>
          <div className="actions">
            <a className="button" href={hotel.phoneHref}>Kiểm tra phòng trống</a>
            <Link className="text-link" href="/phong">Xem hạng phòng</Link>
          </div>
        </div>
        <div className="hero-art">
          <div className="hero-logo">
            <Image src={`${process.env.NEXT_PUBLIC_PAGES_BASE_PATH ?? ""}/tui-ba-gang-logo.webp`} alt="Logo Túi Ba Gang Central Hotel" width={960} height={960} sizes="(max-width: 52rem) 80vw, 430px" preload />
          </div>
        </div>
      </section>
      <section className="site-width home-section">
        <h2>Ở ngay trung tâm Đà Lạt</h2>
        <ul className="room-grid">
          <li className="room-card"><h3>Vài phút tới chợ</h3><p>Chợ Đà Lạt cách khách sạn khoảng 200–300 m.</p></li>
          <li className="room-card"><h3>Thuận tiện đi bộ</h3><p>Dễ dàng ghé khu Hòa Bình và Hồ Xuân Hương.</p></li>
          <li className="room-card"><h3>Đặt phòng trực tiếp</h3><p>Liên hệ lễ tân để hỏi phòng theo ngày lưu trú.</p></li>
        </ul>
      </section>
      <section className="site-width home-section">
        <h2>Hạng phòng</h2>
        <RoomCards />
      </section>
      <section className="site-width home-section">
        <h2>Vị trí &amp; Đà Lạt</h2>
        <p>Từ đường 3 Tháng 2, bạn có thể đi bộ 3–5 phút đến chợ Đà Lạt rồi ghé khu Hòa Bình hoặc Hồ Xuân Hương.</p>
        <Link className="text-link" href="/vi-tri">Xem vị trí và bản đồ</Link>
      </section>
      <section className="site-width home-section">
        <h2>Tiện nghi</h2>
        <p>Hỏi lễ tân về tiện nghi trong phòng, bữa sáng và chỗ đỗ xe trước ngày đến.</p>
        <Link className="text-link" href="/tien-nghi">Xem thông tin tiện nghi</Link>
      </section>
      <section className="site-width home-section">
        <h2>Đánh giá của khách</h2>
        <a className="text-link" href={hotel.reviews}>Đọc đánh giá trên Google</a>
      </section>
      <section className="site-width home-section">
        <h2>Đặt phòng trực tiếp</h2>
        <p>{hotel.address}</p>
        <div className="actions">
          <a className="button" href={hotel.phoneHref}>Gọi {hotel.phone}</a>
          <Link className="text-link" href="/lien-he">Liên hệ khách sạn</Link>
        </div>
      </section>
    </>
  );
}

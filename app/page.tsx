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
          <p className="eyebrow">Đường 3 Tháng 2 · Đà Lạt</p>
          <h1>Túi Ba Gang <span>Central Hotel</span></h1>
          <p className="lede">Khách sạn trung tâm Đà Lạt – Cách chợ chỉ vài phút đi bộ.</p>
          <div className="actions">
            <a className="button" href={hotel.phoneHref}>Gọi hỏi phòng trống</a>
            <a className="text-link" href="#hang-phong">Xem hạng phòng</a>
          </div>
        </div>
        <figure className="hero-art">
          <picture>
            <source media="(max-width: 52rem)" srcSet={`${process.env.NEXT_PUBLIC_PAGES_BASE_PATH ?? ""}/ho-xuan-huong-768.webp`} />
            <Image src={`${process.env.NEXT_PUBLIC_PAGES_BASE_PATH ?? ""}/ho-xuan-huong.webp`} alt="Cảnh Hồ Xuân Hương ở trung tâm Đà Lạt" width={1440} height={1080} loading="eager" fetchPriority="high" unoptimized />
          </picture>
          <figcaption>Hồ Xuân Hương, Đà Lạt · <a href="https://commons.wikimedia.org/wiki/File:Xuan_Huong_Lake_05.jpg">Ảnh Diane Selwyn</a></figcaption>
        </figure>
      </section>
      <section className="home-facts" aria-label="Thông tin lưu trú">
        <ul className="site-width">
          <li><strong>3–5 phút đi bộ</strong><span>Đến chợ Đà Lạt, khoảng 200–300 m</span></li>
          <li><strong>Trung tâm Đà Lạt</strong><span>Gần khu Hòa Bình và Hồ Xuân Hương</span></li>
          <li><strong>Đặt trực tiếp với lễ tân</strong><a href={hotel.phoneHref}>{hotel.phone}</a></li>
        </ul>
      </section>
      <section className="site-width home-section home-rooms" id="hang-phong">
        <h2>Hạng phòng</h2>
        <p>Chọn hạng phòng để xem chi tiết và hỏi lễ tân theo ngày lưu trú.</p>
        <RoomCards />
      </section>
      <section className="site-width home-section home-location">
        <div>
          <h2>Vị trí &amp; Đà Lạt</h2>
          <p>{hotel.address}</p>
        </div>
        <Link className="text-link" href="/vi-tri">Xem vị trí và bản đồ</Link>
      </section>
      <div className="site-width home-support">
        <section>
          <h2>Tiện nghi</h2>
          <p>Thông tin cần hỏi trước chuyến đi, từ Wi-Fi đến chỗ đỗ xe.</p>
          <Link className="text-link" href="/tien-nghi">Xem thông tin tiện nghi</Link>
        </section>
        <section>
          <h2>Đánh giá của khách</h2>
          <a className="text-link" href={hotel.reviews}>Đọc đánh giá trên Google</a>
        </section>
      </div>
      <section className="home-booking">
        <div className="site-width">
          <div>
            <h2>Đặt phòng trực tiếp</h2>
            <p>Gọi lễ tân để hỏi giá và tình trạng phòng theo ngày.</p>
          </div>
          <a className="button" href={hotel.phoneHref}>Gọi {hotel.phone}</a>
        </div>
      </section>
    </>
  );
}

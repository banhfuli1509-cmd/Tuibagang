import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { faqItems } from "@/lib/faq";
import { galleryItems } from "@/lib/gallery";
import { hotel } from "@/lib/hotel";
import { HeroSlider } from "./hero-slider";
import { JsonLd } from "./json-ld";
import { RoomCards } from "./room-cards";
import { ScrollReveal } from "./scroll-reveal";

export const metadata: Metadata = { alternates: { canonical: hotel.url } };

export default function HomePage() {
  return (
    <>
      <ScrollReveal />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": ["Hotel", "LocalBusiness"],
        "@id": `${hotel.url}#hotel`, name: hotel.name, url: hotel.url,
        telephone: hotel.phone, hasMap: hotel.maps, sameAs: [hotel.facebook],
        image: [`${hotel.url}a10-anh-2026-10-08.jpg`, `${hotel.url}ho-xuan-huong.webp`],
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
        <HeroSlider />
      </section>
      <section className="home-facts" aria-label="Thông tin lưu trú">
        <ul className="site-width" data-scroll-reveal>
          <li><strong>Khoảng 6 phút đi bộ</strong><span>Đến chợ Đà Lạt (400 m theo Google Maps)</span></li>
          <li><strong>Trung tâm Đà Lạt</strong><span>Gần khu Hòa Bình và Hồ Xuân Hương</span></li>
          <li><strong>Đặt trực tiếp với lễ tân</strong><a href={hotel.phoneHref}>{hotel.phone}</a></li>
        </ul>
      </section>
      <section className="site-width home-section hotel-lobby-section" data-scroll-reveal>
        <div className="hotel-lobby-heading">
          <p className="eyebrow">Không gian khách sạn</p>
          <h2>Khách sạn và sảnh chờ</h2>
        </div>
        <div className="hotel-lobby-grid">
          <figure>
            <div className="hotel-lobby-frame"><Image src="/khach-san-01.png" alt="Tổng thể khách sạn Túi Ba Gang Central Hotel" width={1200} height={900} unoptimized /></div>
            <figcaption>Ảnh khách sạn · Ngoại cảnh và mặt tiền</figcaption>
          </figure>
          <figure>
            <div className="hotel-lobby-frame"><Image src="/sanh-01.png" alt="Sảnh và khu lễ tân Túi Ba Gang Central Hotel" width={1200} height={900} unoptimized /></div>
            <figcaption>Ảnh sảnh · Khu lễ tân và không gian chờ</figcaption>
          </figure>
        </div>
      </section>
      <section className="site-width home-section home-rooms" id="hang-phong" data-scroll-reveal>
        <h2>Hạng phòng</h2>
        <p>Chọn hạng phòng để xem chi tiết và hỏi lễ tân theo ngày lưu trú.</p>
        <RoomCards />
      </section>
      <section className="site-width home-section home-location" data-scroll-reveal>
        <div>
          <h2>Vị trí &amp; Đà Lạt</h2>
          <p>{hotel.address}</p>
        </div>
        <Link className="text-link" href="/vi-tri">Xem vị trí và bản đồ</Link>
      </section>
      <section className="site-width home-section" id="gioi-thieu" data-scroll-reveal>
        <div className="home-location">
          <div>
            <h2>Giới thiệu khách sạn</h2>
            <p>Nằm giữa trung tâm đường Ba Tháng Hai, thuận tiện đi bộ ra chợ Đà Lạt, khu Hòa Bình và Hồ Xuân Hương. Liên hệ trực tiếp lễ tân để hỏi phòng trống và giá theo ngày.</p>
          </div>
          <Link className="text-link" href="/gioi-thieu">Tìm hiểu thêm</Link>
        </div>
      </section>
      <section className="site-width home-section" id="thu-vien" data-scroll-reveal>
        <div className="home-location">
          <div>
            <h2>Thư viện ảnh</h2>
            <p>Hình ảnh quầy lễ tân, không gian phòng và khu vực quanh khách sạn.</p>
          </div>
          <Link className="text-link" href="/thu-vien">Xem tất cả ảnh</Link>
        </div>
        <ul className="gallery-grid">
          {galleryItems.slice(0, 4).map((item) => (
            <li className="gallery-card" key={item.id}>
              <figure>
                <div className="gallery-frame">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    unoptimized
                  />
                </div>
                <figcaption>
                  {item.caption} · <a href={item.sourceHref}>{item.sourceLabel}</a>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>
      <div className="site-width home-support">
        <section data-scroll-reveal>
          <h2>Tiện nghi</h2>
          <p>Thông tin cần hỏi trước chuyến đi, từ Wi-Fi đến chỗ đỗ xe.</p>
          <Link className="text-link" href="/tien-nghi">Xem thông tin tiện nghi</Link>
        </section>
        <section id="danh-gia" data-scroll-reveal>
          <h2>Đánh giá của khách</h2>
          <p>Xem nhận xét thực tế từ khách đã lưu trú trên hồ sơ Google của khách sạn trước khi đặt phòng.</p>
          <a className="text-link" href={hotel.reviews}>Đọc đánh giá trên Google</a>
        </section>
      </div>
      <section className="site-width home-section" id="faq" data-scroll-reveal>
        <div className="home-location">
          <div>
            <h2>Câu hỏi thường gặp</h2>
            <p>Giải đáp nhanh về vị trí gần chợ, hạng phòng và cách đặt phòng trực tiếp.</p>
          </div>
          <Link className="text-link" href="/faq">Xem tất cả câu hỏi</Link>
        </div>
        <div className="faq-list">
          {faqItems.slice(0, 3).map((item) => (
            <details className="faq-item" name="tuibagang-faq-home" key={item.id}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="home-booking">
        <div className="site-width" data-scroll-reveal>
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

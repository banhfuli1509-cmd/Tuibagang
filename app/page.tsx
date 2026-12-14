import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { faqItems } from "@/lib/faq";
import { galleryItems } from "@/lib/gallery";
import { hotel } from "@/lib/hotel";
import { buildLocaleAlternates } from "@/lib/i18n";
import { HeroSlider } from "./hero-slider";
import { JsonLd } from "./json-ld";
import { RoomCards } from "./room-cards";
import "./landing-page.css";

const basePath = process.env.NEXT_PUBLIC_PAGES_BASE_PATH ?? "";

export const metadata: Metadata = { alternates: buildLocaleAlternates("root", "") };

const homeGallery = (["deluxe", "deluxe-triple", "family-room"] as const).flatMap((id) =>
  galleryItems.filter((item) => item.id === id),
);

const homeQuestions: Partial<Record<string, string>> = {
  "dat-phong-va-gia": "Làm sao để hỏi giá phòng và đặt trực tiếp?",
  "tra-cuu-yeu-cau": "Tôi kiểm tra trạng thái đặt phòng ở đâu?",
};

export default function HomePage() {
  return (
    <div className="landing-page">
      <JsonLd data={{
        "@context": "https://schema.org", "@type": ["Hotel", "LocalBusiness"],
        "@id": `${hotel.url}#hotel`, name: hotel.name, url: hotel.url,
        telephone: hotel.phone, hasMap: hotel.maps, sameAs: [hotel.facebook],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+84-395-561-561",
            contactType: "reservations",
            availableLanguage: ["Vietnamese", "English"],
          },
        ],
        image: [`${hotel.url}tuibagang-cover.png`, `${hotel.url}khach-san-01.png`],
        address: {
          "@type": "PostalAddress", streetAddress: "63A–63B đường Ba Tháng Hai",
          addressLocality: "Phường Xuân Hương, Đà Lạt", addressRegion: "Lâm Đồng", addressCountry: "VN",
        },
      }} />
      <section className="site-width hero" id="gioi-thieu">
        <div className="hero-copy">
          <p className="eyebrow">Đường Ba Tháng Hai · Đà Lạt</p>
          <h1>Túi Ba Gang <span>Central Hotel</span></h1>
          <p className="lede">Khách sạn trung tâm Đà Lạt, cách chợ khoảng 6 phút đi bộ.</p>
          <div className="actions">
            <a className="button" href={hotel.phoneHref}>Gọi hỏi phòng trống</a>
            <a className="text-link" href="#hang-phong">Xem hạng phòng</a>
          </div>
        </div>
        <HeroSlider />
      </section>

      <section className="home-facts" aria-label="Thông tin lưu trú" data-reveal="">
        <ul className="site-width" data-scroll-reveal>
          <li><strong>400 m đến chợ Đà Lạt</strong><span>Khoảng 6 phút đi bộ theo Google Maps</span></li>
          <li><strong>Ở trung tâm Đà Lạt</strong><span>Gần khu Hòa Bình và Hồ Xuân Hương</span></li>
          <li><strong>Hotline đặt phòng</strong><span><a href={hotel.phoneHref}>{hotel.phone}</a></span></li>
        </ul>
      </section>
      <section className="site-width home-section hotel-lobby-section" data-scroll-reveal>
        <div className="hotel-lobby-heading">
          <p className="eyebrow">Không gian khách sạn</p>
          <h2>Khách sạn và sảnh chờ</h2>
        </div>
        <div className="hotel-lobby-grid">
          <figure>
            <div className="hotel-lobby-frame"><Image src={`${basePath}/khach-san-01.png`} alt="Tổng thể khách sạn Túi Ba Gang Central Hotel" width={1200} height={900} unoptimized /></div>
            <figcaption>Ảnh khách sạn · Ngoại cảnh và mặt tiền</figcaption>
          </figure>
          <figure>
            <div className="hotel-lobby-frame"><Image src={`${basePath}/sanh-01.png`} alt="Sảnh và khu lễ tân Túi Ba Gang Central Hotel" width={1200} height={900} unoptimized /></div>
            <figcaption>Ảnh sảnh · Khu lễ tân và không gian chờ</figcaption>
          </figure>
        </div>
      </section>
      <section className="site-width home-section home-rooms" id="hang-phong" data-scroll-reveal>
        <h2>Hạng phòng</h2>
        <p>Chọn hạng phòng, sau đó hỏi lễ tân về tình trạng phòng và giá theo ngày.</p>
        <RoomCards compact />
      </section>

      <div className="home-local">
        <div className="site-width home-local-grid">
          <section className="home-location" data-scroll-reveal>
            <h2>Vị trí &amp; Đà Lạt</h2>
            <p>{hotel.address}</p>
            <Link className="text-link" href="/vi-tri">Xem vị trí và bản đồ</Link>
          </section>
          <section className="home-amenities" data-scroll-reveal>
            <h2>Tiện nghi</h2>
            <p>Tìm hiểu về Wi-Fi, chỗ đỗ xe và thông tin cần hỏi trước chuyến đi.</p>
            <Link className="text-link" href="/tien-nghi">Xem tiện nghi</Link>
            <a className="text-link" id="danh-gia" href={hotel.reviews}>Đọc đánh giá trên Google</a>
          </section>
        </div>
      </div>

      <section className="site-width home-section home-gallery" id="thu-vien" data-scroll-reveal>
        <h2>Thư viện ảnh</h2>
        <ul className="gallery-grid">
          {homeGallery.map((item) => (
            <li className="gallery-card" key={item.id}>
              <figure>
                <div className="gallery-frame">
                  <Image src={item.src} alt={item.alt} width={item.width} height={item.height} loading="lazy" unoptimized />
                </div>
                <figcaption>
                  {item.caption} · <a href={item.sourceHref}>{item.sourceLabel}</a>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <Link className="text-link" href="/thu-vien">Xem tất cả ảnh</Link>
      </section>

      <section className="site-width home-section home-faq" id="faq" data-scroll-reveal>
        <h2>Câu hỏi thường gặp</h2>
        <div className="faq-list">
          {faqItems.slice(0, 3).map((item) => (
            <details className="faq-item" name="tuibagang-faq-home" key={item.id}>
              <summary>{homeQuestions[item.id] ?? item.question}</summary>
              <p>
                {item.answer}
                {item.id === "dat-phong-va-gia" && <> <Link href="/lien-he#yeu-cau-dat-phong">Gửi yêu cầu đặt phòng</Link>.</>}
                {item.id === "tra-cuu-yeu-cau" && <> <Link href="/tra-cuu">Mở trang tra cứu</Link>.</>}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="home-booking">
        <div className="site-width" data-scroll-reveal>
          <div>
            <h2>Đặt phòng trực tiếp</h2>
            <p>Gọi lễ tân để hỏi phòng trống và giá theo ngày.</p>
          </div>
          <div className="actions">
            <a className="button" href={hotel.phoneHref}>Gọi hotline {hotel.phone}</a>
          </div>
        </div>
      </section>
    </div>
  );
}

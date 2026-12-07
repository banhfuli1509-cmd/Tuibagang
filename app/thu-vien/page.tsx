import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { galleryItems } from "@/lib/gallery";
import { hotel } from "@/lib/hotel";
import { ScrollReveal } from "../scroll-reveal";

export const metadata: Metadata = {
  title: "Thư viện ảnh",
  description: "Hình ảnh quầy lễ tân, hạng phòng và không gian quanh Túi Ba Gang Central Hotel ở trung tâm Đà Lạt.",
  alternates: { canonical: `${hotel.url}thu-vien/` },
};

export default function GalleryPage() {
  return (
    <section className="site-width inner-page">
      <ScrollReveal cssOnly />
      <p className="eyebrow">Hình ảnh thực tế</p>
      <h1>Thư viện ảnh</h1>
      <p className="lede">Tổng hợp ảnh quầy lễ tân, hạng phòng và cảnh Hồ Xuân Hương gần khách sạn để bạn tham khảo trước khi đặt.</p>
      <ul className="gallery-grid">
        {galleryItems.map((item) => (
          <li className="gallery-card" key={item.id} data-scroll-reveal>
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
      <div className="actions">
        <Link className="button" href="/lien-he#yeu-cau-dat-phong">Gửi yêu cầu đặt phòng</Link>
        <Link className="text-link" href="/phong">Xem hạng phòng</Link>
      </div>
    </section>
  );
}

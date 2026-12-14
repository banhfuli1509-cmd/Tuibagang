import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hotel } from "@/lib/hotel";
import { buildLocaleAlternates } from "@/lib/i18n";
import { findRoom, rooms } from "@/lib/rooms";
import { JsonLd } from "@/app/json-ld";

type RoomPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return rooms.flatMap(({ slug }) => [{ slug }, { slug: `${slug}-mau` }]);
}

export async function generateMetadata({ params }: RoomPageProps): Promise<Metadata> {
  const { slug } = await params;
  const room = findRoom(slug);
  return room ? {
    title: room.name,
    description: room.summary,
    alternates: buildLocaleAlternates("root", `phong/${room.slug}`),
  } : {};
}

export default async function RoomPage({ params }: RoomPageProps) {
  const room = findRoom((await params).slug);
  if (!room) notFound();
  return (
    <section className="site-width inner-page">
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "HotelRoom", name: room.name,
        url: `${hotel.url}phong/${room.slug}/`,
        containedInPlace: { "@id": `${hotel.url}#hotel` },
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Trang chủ", item: hotel.url },
          { "@type": "ListItem", position: 2, name: "Hạng phòng", item: `${hotel.url}phong/` },
          { "@type": "ListItem", position: 3, name: room.name, item: `${hotel.url}phong/${room.slug}/` },
        ],
      }} />
      <Link className="text-link breadcrumb" href="/phong">← Tất cả hạng phòng</Link>
      <h1>{room.name}</h1>
      <p className="lede">{room.summary}</p>
      <div className="room-gallery">
        {room.images.map((image) => (
          <figure className="room-gallery-item" key={image.src}>
            <div className="room-gallery-frame">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                unoptimized
              />
            </div>
            <figcaption>{image.caption}</figcaption>
          </figure>
        ))}
      </div>
      <div className="detail-panel">
        <h2>Thông tin hạng phòng &amp; hỏi giá theo ngày</h2>
        <dl>
          <div>
            <dt>Hướng phòng</dt>
            <dd>{room.viewLabel}</dd>
          </div>
          <div>
            <dt>Diện tích</dt>
            <dd>{room.areaLabel}</dd>
          </div>
          <div>
            <dt>Giường</dt>
            <dd>{room.bedLabel}</dd>
          </div>
          <div>
            <dt>Sức chứa</dt>
            <dd>{room.capacityLabel}</dd>
          </div>
          <div>
            <dt>Bố trí</dt>
            <dd>{room.beddingNote}</dd>
          </div>
          <div>
            <dt>Giá &amp; tình trạng phòng</dt>
            <dd>{room.priceLabel} · {room.bookingNote}</dd>
          </div>
        </dl>
        <div className="actions">
          <a className="button" href={hotel.phoneHref}>Gọi đặt phòng</a>
          <Link className="text-link" href={`/lien-he?phong=${room.slug}#yeu-cau-dat-phong`}>Gửi yêu cầu đặt phòng</Link>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hotel } from "@/lib/hotel";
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
    alternates: { canonical: `${hotel.url}phong/${room.slug}/` },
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
      <Link className="text-link breadcrumb" href="/phong">← Tất cả hạng phòng</Link>
      <h1>{room.name}</h1>
      <p className="lede">{room.summary}</p>
      <div className="detail-panel">
        <h2>Hỏi phòng trống và giá</h2>
        <p>Cho lễ tân biết ngày đến, ngày đi và số khách để được tư vấn sức chứa, tiện nghi và giá theo ngày.</p>
        <a className="button" href={hotel.phoneHref}>Gọi đặt phòng</a>
      </div>
    </section>
  );
}

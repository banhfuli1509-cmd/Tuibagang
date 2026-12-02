import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hotel } from "@/lib/hotel";
import { formatRoomRate, sampleRooms } from "@/lib/rooms";

type RoomPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return sampleRooms.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: RoomPageProps): Promise<Metadata> {
  const { slug } = await params;
  const room = sampleRooms.find((item) => item.slug === slug);
  return room ? { title: room.name, description: room.summary } : {};
}

export default async function RoomPage({ params }: RoomPageProps) {
  const { slug } = await params;
  const room = sampleRooms.find((item) => item.slug === slug);
  if (!room) notFound();

  return (
    <section className="site-width inner-page">
      <Link className="text-link breadcrumb" href="/phong">← Tất cả hạng phòng</Link>
      <h1>{room.name}</h1>
      <p className="notice">Dữ liệu mẫu. Vui lòng gọi khách sạn để hỏi hạng phòng và giá thực tế.</p>
      <p className="lede">{room.summary}</p>
      <div className="detail-panel">
        <h2>Thông tin mẫu</h2>
        <dl>
          <div><dt>Sức chứa</dt><dd>{room.maxGuests} khách</dd></div>
          <div><dt>Giá mẫu</dt><dd>{formatRoomRate(room.rateVnd)} / đêm</dd></div>
        </dl>
        <h2>Tiện nghi mẫu</h2>
        <ul className="amenity-list">{room.amenities.map((amenity) => <li key={amenity}>{amenity}</li>)}</ul>
        <a className="button" href={hotel.phoneHref}>Gọi hỏi phòng</a>
      </div>
    </section>
  );
}

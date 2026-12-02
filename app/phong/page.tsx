import type { Metadata } from "next";
import Link from "next/link";
import { formatRoomRate, sampleRooms } from "@/lib/rooms";

export const metadata: Metadata = {
  title: "Hạng phòng",
  description: "Khám phá bố cục danh sách phòng của Túi Ba Gang Central Hotel tại Đà Lạt.",
};

export default function RoomsPage() {
  return (
    <section className="site-width inner-page">
      <p className="eyebrow">Túi Ba Gang Central Hotel</p>
      <h1>Hạng phòng</h1>
      <p className="notice">Dữ liệu mẫu. Tên phòng, tiện nghi và giá dưới đây dùng để xem thử giao diện.</p>
      <ul className="room-grid">
        {sampleRooms.map((room) => (
          <li className="room-card" key={room.slug}>
            <h2>{room.name}</h2>
            <p>{room.summary}</p>
            <p className="room-meta">{room.maxGuests} khách • Giá mẫu {formatRoomRate(room.rateVnd)} / đêm</p>
            <Link className="text-link" href={`/phong/${room.slug}`}>Xem {room.name.toLowerCase()} <span aria-hidden="true">↗</span></Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

import Link from "next/link";
import { rooms } from "@/lib/rooms";

export function RoomCards({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  return (
    <ul className="room-grid">
      {rooms.map((room) => (
        <li className="room-card" key={room.slug}>
          <Heading>{room.name}</Heading>
          <p>{room.summary}</p>
          <Link className="text-link" href={`/phong/${room.slug}`} aria-label={`Xem chi tiết ${room.name.toLowerCase()}`}>Xem chi tiết</Link>
        </li>
      ))}
    </ul>
  );
}

import Image from "next/image";
import Link from "next/link";
import { rooms } from "@/lib/rooms";

export function RoomCards({
  heading: Heading = "h3",
  compact = false,
}: { heading?: "h2" | "h3"; compact?: boolean }) {
  return (
    <ul className="room-grid">
      {rooms.map((room) => {
        const primaryImage = room.images[0];
        return (
          <li className="room-card" key={room.slug}>
            <Link className="room-card-media" href={`/phong/${room.slug}`} tabIndex={-1} aria-hidden="true">
              <Image
                src={primaryImage.src}
                alt=""
                width={primaryImage.width}
                height={primaryImage.height}
                loading="lazy"
                unoptimized
              />
            </Link>
            <div className="room-card-copy">
              <Heading>{room.name}</Heading>
              {!compact && <p>{room.summary}</p>}
              <p className="room-meta">{room.capacityLabel}</p>
              <div className="room-card-actions">
                <Link className="text-link" href={`/phong/${room.slug}`} aria-label={`Xem chi tiết ${room.name.toLowerCase()}`}>Xem chi tiết</Link>
                <Link className="text-link" href={`/lien-he?phong=${room.slug}#yeu-cau-dat-phong`}>Hỏi phòng trống</Link>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

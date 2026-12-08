import Image from "next/image";
import Link from "next/link";
import { getDictionary, type Locale } from "@/lib/i18n";
import { rooms } from "@/lib/rooms";

export function RoomCards({
  heading: Heading = "h3",
  compact = false,
  locale = "vi",
  routePrefix = "",
}: {
  heading?: "h2" | "h3";
  compact?: boolean;
  locale?: Locale;
  routePrefix?: string;
}) {
  const dict = getDictionary(locale);

  return (
    <ul className="room-grid">
      {rooms.map((room) => {
        const primaryImage = room.images[0];
        const localized = dict.rooms.find((r) => r.slug === room.slug) ?? room;
        const roomHref = `${routePrefix}/phong/${room.slug}`;
        const contactHref = `${routePrefix}/lien-he?phong=${room.slug}#yeu-cau-dat-phong`;

        return (
          <li className="room-card" key={room.slug}>
            <Link className="room-card-media" href={roomHref} tabIndex={-1} aria-hidden="true">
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
              <Heading>{localized.name}</Heading>
              {!compact && <p>{localized.summary}</p>}
              <p className="room-meta">{localized.capacityLabel}</p>
              <div className="room-card-actions">
                <Link
                  className="text-link"
                  href={roomHref}
                  aria-label={`${dict.home.roomDetailsCta} ${localized.name.toLowerCase()}`}
                >
                  {dict.home.roomDetailsCta}
                </Link>
                <Link className="text-link" href={contactHref}>
                  {dict.home.roomAskCta}
                </Link>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

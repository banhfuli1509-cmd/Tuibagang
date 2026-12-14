import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/app/json-ld";
import { hotel } from "@/lib/hotel";
import { buildLocaleAlternates, getDictionary, isLocale, locales } from "@/lib/i18n";
import { findRoom, rooms } from "@/lib/rooms";

type LocalizedRoomProps = {
  params: Promise<{ lang: string; slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    rooms.map(({ slug }) => ({ lang, slug })),
  );
}

export async function generateMetadata({ params }: LocalizedRoomProps): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  const room = findRoom(slug);
  const localizedRoom = dict.rooms.find((r) => r.slug === room?.slug);
  if (!room || !localizedRoom) return {};

  return {
    title: localizedRoom.name,
    description: localizedRoom.summary,
    alternates: buildLocaleAlternates(lang, `phong/${room.slug}`),
  };
}

export default async function LocalizedRoomPage({ params }: LocalizedRoomProps) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const room = findRoom(slug);
  if (!room) notFound();

  const dict = getDictionary(lang);
  const localized = dict.rooms.find((r) => r.slug === room.slug) ?? room;
  const routePrefix = `/${lang}`;
  const canonicalUrl = `${hotel.url}${lang}/phong/${room.slug}/`;

  return (
    <section className="site-width inner-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HotelRoom",
          name: localized.name,
          url: canonicalUrl,
          containedInPlace: { "@id": `${hotel.url}#hotel` },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: lang === "en" ? "Home" : "Trang chủ", item: `${hotel.url}${lang}/` },
            { "@type": "ListItem", position: 2, name: dict.roomsPage.title, item: `${hotel.url}${lang}/phong/` },
            { "@type": "ListItem", position: 3, name: localized.name, item: canonicalUrl },
          ],
        }}
      />
      <Link className="text-link breadcrumb" href={`${routePrefix}/phong`}>
        {dict.roomsPage.backAllRooms}
      </Link>
      <h1>{localized.name}</h1>
      <p className="lede">{localized.summary}</p>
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
        <h2>{dict.roomsPage.detailHeading}</h2>
        <dl>
          <div>
            <dt>{lang === "en" ? "Room view" : "Hướng phòng"}</dt>
            <dd>{room.viewLabel}</dd>
          </div>
          <div>
            <dt>{lang === "en" ? "Area" : "Diện tích"}</dt>
            <dd>{room.areaLabel}</dd>
          </div>
          <div>
            <dt>{dict.roomsPage.capacityLabel}</dt>
            <dd>{localized.capacityLabel}</dd>
          </div>
          <div>
            <dt>{dict.roomsPage.beddingLabel}</dt>
            <dd>{localized.beddingNote}</dd>
          </div>
          <div>
            <dt>{dict.roomsPage.rateLabel}</dt>
            <dd>{localized.bookingNote}</dd>
          </div>
        </dl>
        <div className="actions">
          <a className="button" href={hotel.phoneHref}>
            {dict.roomsPage.callToBook}
          </a>
          <Link className="text-link" href={`${routePrefix}/lien-he?phong=${room.slug}#yeu-cau-dat-phong`}>
            {dict.roomsPage.sendRequest}
          </Link>
        </div>
      </div>
    </section>
  );
}

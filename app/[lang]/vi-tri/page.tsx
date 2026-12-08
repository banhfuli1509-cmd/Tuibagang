import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hotel } from "@/lib/hotel";
import { buildLocaleAlternates, getDictionary, isLocale, locales } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: dict.locationPage.metaTitle,
    description: dict.locationPage.metaDescription,
    alternates: buildLocaleAlternates(lang, "vi-tri"),
  };
}

export default async function LocalizedLocationPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <section className="site-width inner-page">
      <h1>{dict.locationPage.title}</h1>
      <p className="lede">{dict.locationPage.lede}</p>
      <p>{hotel.address}</p>
      <ul className="amenity-list">
        <li>
          {lang === "en" ? "Da Lat Market: 400 m, about a 6-minute walk on Google Maps (" : "Chợ Đà Lạt: 400 m, khoảng 6 phút đi bộ theo Google Maps ("}
          <a className="text-link" href={hotel.walkingRouteMarket}>
            {dict.locationPage.walkingRouteCta}
          </a>
          ).
        </li>
        {dict.locationPage.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="actions">
        <a className="text-link" href={hotel.maps}>
          {dict.locationPage.openMapsCta}
        </a>
        <a className="button" href={hotel.phoneHref}>
          {dict.locationPage.bookCta}
        </a>
      </div>
      <iframe className="hotel-map" title={dict.locationPage.mapTitle} loading="lazy" src={hotel.mapEmbed} />
    </section>
  );
}

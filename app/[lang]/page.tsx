import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HeroSlider } from "@/app/hero-slider";
import { JsonLd } from "@/app/json-ld";
import { RoomCards } from "@/app/room-cards";
import { galleryItems } from "@/lib/gallery";
import { hotel } from "@/lib/hotel";
import { buildLocaleAlternates, getDictionary, isLocale, locales } from "@/lib/i18n";
import "@/app/landing-page.css";

const basePath = process.env.NEXT_PUBLIC_PAGES_BASE_PATH ?? "";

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
    title: { absolute: dict.home.metaTitle },
    description: dict.home.metaDescription,
    alternates: buildLocaleAlternates(lang, ""),
    openGraph: {
      locale: dict.ogLocale,
      title: dict.home.metaTitle,
      description: dict.home.metaDescription,
      url: `${hotel.url}${lang}/`,
    },
  };
}

const homeGallery = (["deluxe", "deluxe-triple", "family-room"] as const).flatMap((id) =>
  galleryItems.filter((item) => item.id === id),
);

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const routePrefix = `/${lang}`;

  return (
    <div className="landing-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": ["Hotel", "LocalBusiness"],
          "@id": `${hotel.url}#hotel`,
          name: hotel.name,
          url: `${hotel.url}${lang}/`,
          telephone: hotel.phone,
          hasMap: hotel.maps,
          sameAs: [hotel.facebook],
          contactPoint: [
            {
              "@type": "ContactPoint",
              telephone: "+84-395-561-561",
              contactType: "reservations",
              availableLanguage: ["Vietnamese", "English"],
            },
          ],
          image: [`${hotel.url}tuibagang-cover.png`, `${hotel.url}khach-san-01.png`],
          address: {
            "@type": "PostalAddress",
            streetAddress: "63A–63B đường Ba Tháng Hai",
            addressLocality: "Phường Xuân Hương, Đà Lạt",
            addressRegion: "Lâm Đồng",
            addressCountry: "VN",
          },
        }}
      />
      <section className="site-width hero" id="gioi-thieu">
        <div className="hero-copy">
          <p className="eyebrow">{dict.home.eyebrow}</p>
          <h1>
            Túi Ba Gang <span>Central Hotel</span>
          </h1>
          <p className="lede">{dict.home.lede}</p>
          <div className="actions">
            <a className="button" href={hotel.phoneHref}>
              {dict.home.callCta}
            </a>
            <a className="text-link" href="#hang-phong">
              {dict.home.viewRoomsCta}
            </a>
          </div>
        </div>
        <HeroSlider locale={lang} />
      </section>

      <section className="home-facts" aria-label={dict.home.factsAriaLabel} data-reveal="">
        <ul className="site-width" data-scroll-reveal>
          {dict.home.facts.map((fact) => (
            <li key={fact.title}>
              <strong>{fact.title}</strong>
              {fact.isPhone ? (
                <span>
                  <a href={hotel.phoneHref}>{hotel.phone}</a>
                </span>
              ) : (
                <span>{fact.detail}</span>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="site-width home-section hotel-lobby-section" data-scroll-reveal>
        <div className="hotel-lobby-heading">
          <p className="eyebrow">{lang === "en" ? "Hotel spaces" : "Không gian khách sạn"}</p>
          <h2>{lang === "en" ? "Hotel exterior and lobby" : "Khách sạn và sảnh chờ"}</h2>
        </div>
        <div className="hotel-lobby-grid">
          <figure>
            <div className="hotel-lobby-frame"><Image src={`${basePath}/khach-san-01.png`} alt="Túi Ba Gang Central Hotel exterior" width={1200} height={900} unoptimized /></div>
            <figcaption>{lang === "en" ? "Hotel photo · Exterior and entrance" : "Ảnh khách sạn · Ngoại cảnh và mặt tiền"}</figcaption>
          </figure>
          <figure>
            <div className="hotel-lobby-frame"><Image src={`${basePath}/sanh-01.png`} alt="Túi Ba Gang Central Hotel lobby and reception" width={1200} height={900} unoptimized /></div>
            <figcaption>{lang === "en" ? "Lobby photo · Reception and guest lounge" : "Ảnh sảnh · Khu lễ tân và không gian chờ"}</figcaption>
          </figure>
        </div>
      </section>

      <section className="site-width home-section home-rooms" id="hang-phong" data-scroll-reveal>
        <h2>{dict.home.roomsTitle}</h2>
        <p>{dict.home.roomsLead}</p>
        <RoomCards compact locale={lang} routePrefix={routePrefix} />
      </section>

      <div className="home-local">
        <div className="site-width home-local-grid">
          <section className="home-location" data-scroll-reveal>
            <h2>{dict.home.locationTitle}</h2>
            <p>{hotel.address}</p>
            <Link className="text-link" href={`${routePrefix}/vi-tri`}>
              {dict.home.locationCta}
            </Link>
          </section>
          <section className="home-amenities" data-scroll-reveal>
            <h2>{dict.home.amenitiesTitle}</h2>
            <p>{dict.home.amenitiesLead}</p>
            <Link className="text-link" href="/tien-nghi">
              {dict.home.amenitiesCta}
            </Link>
            <a className="text-link" id="danh-gia" href={hotel.reviews}>
              {dict.home.reviewsCta}
            </a>
          </section>
        </div>
      </div>

      <section className="site-width home-section home-gallery" id="thu-vien" data-scroll-reveal>
        <h2>{dict.home.galleryTitle}</h2>
        <ul className="gallery-grid">
          {homeGallery.map((item) => (
            <li className="gallery-card" key={item.id}>
              <figure>
                <div className="gallery-frame">
                  <Image src={item.src} alt={item.alt} width={item.width} height={item.height} loading="lazy" unoptimized />
                </div>
                <figcaption>
                  {item.caption} · <a href={item.sourceHref}>{item.sourceLabel}</a>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <Link className="text-link" href="/thu-vien">
          {dict.home.galleryCta}
        </Link>
      </section>

      <section className="site-width home-section home-faq" id="faq" data-scroll-reveal>
        <h2>{dict.home.faqTitle}</h2>
        <div className="faq-list">
          {dict.home.faqItems.map((item) => (
            <details className="faq-item" name={`tuibagang-faq-${lang}`} key={item.id}>
              <summary>{item.question}</summary>
              <p>
                {item.answer}
                {item.actionHref && item.actionLabel && (
                  <>
                    {" "}
                    <Link href={item.actionHref}>{item.actionLabel}</Link>.
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="home-booking">
        <div className="site-width" data-scroll-reveal>
          <div>
            <h2>{dict.home.bookingTitle}</h2>
            <p>{dict.home.bookingLead}</p>
          </div>
          <div className="actions">
            <a className="button" href={hotel.phoneHref}>
              {dict.home.bookingCallLabel}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

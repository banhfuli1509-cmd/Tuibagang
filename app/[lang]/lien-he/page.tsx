import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BookingForm } from "@/app/lien-he/booking-form";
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
    title: dict.contactPage.metaTitle,
    description: dict.contactPage.metaDescription,
    alternates: buildLocaleAlternates(lang, "lien-he"),
  };
}

export default async function LocalizedContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <section className="site-width inner-page">
      <p className="eyebrow">{dict.contactPage.eyebrow}</p>
      <h1>{dict.contactPage.title}</h1>
      <div className="contact-grid">
        <div className="detail-panel">
          <h2>{hotel.name}</h2>
          <address>{hotel.address}</address>
          <div className="actions">
            <a className="button" href={hotel.bookingPhoneHref}>
              Booking: {hotel.bookingPhone}
            </a>
            <a className="text-link" href={hotel.phoneHref}>
              {dict.contactPage.callCta}
            </a>
            <a className="text-link" href={hotel.facebook}>
              {dict.contactPage.facebookCta} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="detail-panel" id="yeu-cau-dat-phong">
          <h2>{dict.contactPage.formTitle}</h2>
          <p>{dict.contactPage.formLead}</p>
          <Suspense fallback={<p>{dict.contactPage.formLoading}</p>}>
            <BookingForm />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

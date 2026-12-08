import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RoomCards } from "@/app/room-cards";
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
    title: dict.roomsPage.metaTitle,
    description: dict.roomsPage.metaDescription,
    alternates: buildLocaleAlternates(lang, "phong"),
  };
}

export default async function LocalizedRoomsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <section className="site-width inner-page">
      <h1>{dict.roomsPage.title}</h1>
      <p className="lede">{dict.roomsPage.lede}</p>
      <RoomCards heading="h2" locale={lang} routePrefix={`/${lang}`} />
    </section>
  );
}

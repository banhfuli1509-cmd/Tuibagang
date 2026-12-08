import { hotel } from "@/lib/hotel";
import { enDictionary } from "./en";
import { locales, type Dictionary, type Locale } from "./types";
import { viDictionary } from "./vi";

export { locales, type Dictionary, type Locale } from "./types";

const dictionaries: Record<Locale, Dictionary> = {
  vi: viDictionary,
  en: enDictionary,
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang];
}

/** Tạo canonical riêng cho ngôn ngữ hiện tại cùng đầy đủ hreflang (vi, en, x-default). */
export function buildLocaleAlternates(lang: Locale | "root", subPath = "") {
  const cleanSub = subPath.replace(/^\/+/, "");
  const normalizedSub = cleanSub ? `${cleanSub.replace(/\/+$/, "")}/` : "";
  const canonical =
    lang === "root"
      ? `${hotel.url}${normalizedSub}`
      : `${hotel.url}${lang}/${normalizedSub}`;

  return {
    canonical,
    languages: {
      vi: `${hotel.url}vi/${normalizedSub}`,
      en: `${hotel.url}en/${normalizedSub}`,
      "x-default": `${hotel.url}${normalizedSub}`,
    },
  };
}

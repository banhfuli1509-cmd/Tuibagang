"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const BILINGUAL_PATHS = new Set([
  "/",
  "/phong",
  "/phong/deluxe",
  "/phong/deluxe-triple",
  "/phong/family-room",
  "/vi-tri",
  "/lien-he",
]);

function normalizePath(path: string) {
  if (path === "/") return "/";
  return path.replace(/\/+$/, "");
}

/** Bộ chuyển đổi ngôn ngữ VI | EN sử dụng Link thật tương thích Static Export. */
export function LangSwitcher() {
  const cleanPath = normalizePath(usePathname() || "/");
  const isEn = cleanPath === "/en" || cleanPath.startsWith("/en/");
  const isViExplicit = cleanPath === "/vi" || cleanPath.startsWith("/vi/");

  let innerPath = cleanPath;
  if (isEn) {
    innerPath = cleanPath.slice(3) || "/";
  } else if (isViExplicit) {
    innerPath = cleanPath.slice(3) || "/";
  }

  const supportsBilingual = BILINGUAL_PATHS.has(innerPath);
  const viHref = supportsBilingual
    ? isEn
      ? innerPath === "/"
        ? "/vi"
        : `/vi${innerPath}`
      : cleanPath
    : cleanPath;
  const enHref = supportsBilingual
    ? innerPath === "/"
      ? "/en"
      : `/en${innerPath}`
    : "/en";

  return (
    <div className="lang-switcher" role="group" aria-label={isEn ? "Language" : "Ngôn ngữ"}>
      <Link
        href={viHref}
        className={`lang-pill${!isEn ? " is-active" : ""}`}
        aria-current={!isEn ? "true" : undefined}
        hrefLang="vi"
      >
        VI
      </Link>
      <span className="lang-sep" aria-hidden="true">|</span>
      <Link
        href={enHref}
        className={`lang-pill${isEn ? " is-active" : ""}`}
        aria-current={isEn ? "true" : undefined}
        hrefLang="en"
      >
        EN
      </Link>
    </div>
  );
}

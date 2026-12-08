"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getDictionary } from "@/lib/i18n";
import { primaryNavItems } from "@/lib/navigation";

const LOCALIZED_PREFIX_PATHS = new Set(["/phong", "/vi-tri", "/lien-he"]);

function normalizePath(path: string) {
  if (path === "/") return "/";
  return path.replace(/\/+$/, "");
}

export function SiteNav() {
  const pathname = normalizePath(usePathname() || "/");
  const isEn = pathname === "/en" || pathname.startsWith("/en/");
  const isViExplicit = pathname === "/vi" || pathname.startsWith("/vi/");
  const dict = getDictionary(isEn ? "en" : "vi");

  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const labelByHref: Record<string, string> = {
    "/phong": dict.nav.rooms,
    "/gioi-thieu": dict.nav.about,
    "/thu-vien": dict.nav.gallery,
    "/vi-tri": dict.nav.location,
    "/tien-nghi": dict.nav.amenities,
    "/faq": dict.nav.faq,
    "/lien-he": dict.nav.contact,
    "/tra-cuu": dict.nav.lookup,
  };

  return (
    <div className="nav-shell">
      <button
        type="button"
        className="nav-toggle"
        ref={toggle}
        aria-expanded={open}
        aria-controls="main-nav"
        aria-label={open ? (isEn ? "Close navigation menu" : "Đóng menu điều hướng") : (isEn ? "Open navigation menu" : "Mở menu điều hướng")}
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? dict.nav.menuClose : dict.nav.menuOpen}
      </button>

      <nav
        id="main-nav"
        className={`site-nav${open ? " is-open" : ""}`}
        aria-label={isEn ? "Primary navigation" : "Điều hướng chính"}
      >
        {primaryNavItems.map((item) => {
          const itemPath = normalizePath(item.href);
          const localizedHref =
            LOCALIZED_PREFIX_PATHS.has(itemPath) && (isEn || isViExplicit)
              ? `${isEn ? "/en" : "/vi"}${itemPath}`
              : item.href;
          const normalizedTarget = normalizePath(localizedHref);
          const isActive =
            pathname === normalizedTarget || pathname.startsWith(`${normalizedTarget}/`);
          return (
            <Link
              key={item.href}
              href={localizedHref}
              data-home-secondary={item.href === "/tien-nghi" || item.href === "/lien-he" ? "" : undefined}
              aria-current={isActive ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {labelByHref[item.href] ?? item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

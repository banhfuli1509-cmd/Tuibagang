"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { primaryNavItems } from "@/lib/navigation";

function normalizePath(path: string) {
  if (path === "/") return "/";
  return path.replace(/\/+$/, "");
}

export function SiteNav() {
  const pathname = normalizePath(usePathname() || "/");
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

  return (
    <div className="nav-shell">
      <button
        type="button"
        className="nav-toggle"
        ref={toggle}
        aria-expanded={open}
        aria-controls="main-nav"
        aria-label={open ? "Đóng menu điều hướng" : "Mở menu điều hướng"}
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? "Đóng" : "Menu"}
      </button>

      <nav
        id="main-nav"
        className={`site-nav${open ? " is-open" : ""}`}
        aria-label="Điều hướng chính"
      >
        {primaryNavItems.map((item) => {
          const itemPath = normalizePath(item.href);
          const isActive =
            pathname === itemPath || pathname.startsWith(`${itemPath}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              data-home-secondary={item.href === "/tien-nghi" || item.href === "/lien-he" ? "" : undefined}
              aria-current={isActive ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

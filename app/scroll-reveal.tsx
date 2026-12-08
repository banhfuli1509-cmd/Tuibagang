"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function ScrollReveal({ cssOnly = false }: { cssOnly?: boolean }) {
  const pathname = usePathname();

  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-scroll-reveal]"),
    );
    if (targets.length === 0) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (cssOnly || reduceMotion.matches || typeof IntersectionObserver === "undefined") {
      targets.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
    );

    const viewportBottom = window.innerHeight || document.documentElement.clientHeight;
    for (const el of targets) {
      const rect = el.getBoundingClientRect();
      if (rect.top < viewportBottom) {
        el.classList.add("is-revealed");
      } else {
        observer.observe(el);
      }
    }

    return () => observer.disconnect();
  }, [cssOnly, pathname]);

  return null;
}

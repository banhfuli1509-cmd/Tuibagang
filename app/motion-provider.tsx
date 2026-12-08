"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function MotionProvider() {
  const pathname = usePathname();

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal], [data-scroll-reveal]"));
    if (targets.length === 0) return;

    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      targets.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    document.documentElement.classList.add("has-reveal-motion");

    const revealVisibleNow = () => {
      const threshold = window.innerHeight * 0.96;
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          el.classList.add("is-revealed");
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
    );

    targets.forEach((el) => {
      if (!el.classList.contains("is-revealed")) {
        observer.observe(el);
      }
    });

    revealVisibleNow();

    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}

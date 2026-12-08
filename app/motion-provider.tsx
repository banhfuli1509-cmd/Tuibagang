"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Điều phối hiệu ứng hiện dần tiết chế khi cuộn trang.
 * Khi cài được `gsap` + `lenis` trên Node 24 LTS, có thể nạp động tại đây với:
 * `lenis({ autoRaf: false })`, `lenis.on("scroll", ScrollTrigger.update)`,
 * một `gsap.ticker` duy nhất và `gsap.ticker.lagSmoothing(0)`.
 */
export function MotionProvider() {
  const pathname = usePathname();

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal], [data-scroll-reveal]"));
    const roomCards = Array.from(document.querySelectorAll<HTMLElement>(".room-card"));

    const revealAll = () => {
      targets.forEach((el) => el.classList.add("is-revealed"));
      roomCards.forEach((card) => {
        card.style.transitionDelay = "";
        card.classList.add("is-stagger-reveal");
      });
    };

    if (targets.length === 0 && roomCards.length === 0) return;

    if (reducedMotionQuery.matches || typeof IntersectionObserver === "undefined") {
      revealAll();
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

    roomCards.forEach((card, idx) => {
      card.classList.add("is-stagger-reveal");
      card.style.transitionDelay = `${Math.min(idx, 3) * 60}ms`;
    });

    revealVisibleNow();

    const onReducedMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        observer.disconnect();
        revealAll();
      }
    };
    reducedMotionQuery.addEventListener("change", onReducedMotionChange);

    return () => {
      reducedMotionQuery.removeEventListener("change", onReducedMotionChange);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}

"use client";

import Script from "next/script";
import { useEffect } from "react";
import "./scroll-reveal.css";

type Animation = { revert(): void };
type AnimeWindow = Window & {
  anime?: {
    animate: (target: HTMLElement, options: {
      opacity: [number, number];
      y: [number, number];
      duration: number;
      ease: string;
      onComplete: (animation: Animation) => void;
    }) => Animation;
  };
};

const basePath = process.env.NEXT_PUBLIC_PAGES_BASE_PATH ?? "";
const revealSelector = "[data-scroll-reveal]";

export function ScrollReveal({ cssOnly = false }: { cssOnly?: boolean }) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches || !("IntersectionObserver" in window)) return;

    const main = document.getElementById("noi-dung");
    if (!main) return;

    const items = [...main.querySelectorAll<HTMLElement>(revealSelector)].filter(
      (element) => element.getBoundingClientRect().top > window.innerHeight,
    );
    const running = new Map<HTMLElement, Animation>();

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const element = entry.target as HTMLElement;
        if (!entry.isIntersecting || element.dataset.revealState !== "waiting") continue;

        observer.unobserve(element);
        delete element.dataset.revealState;
        if (reduced.matches || element.matches(":target, :focus-within")) continue;

        const engine = cssOnly ? undefined : (window as AnimeWindow).anime;
        if (!engine) {
          element.dataset.revealState = "css";
          continue;
        }

        running.set(element, engine.animate(element, {
          opacity: [0, 1],
          y: [16, 0],
          duration: 460,
          ease: "out(3)",
          onComplete(animation) {
            running.delete(element);
            animation.revert();
          },
        }));
      }
    });

    const showImmediately = (element: HTMLElement) => {
      observer.unobserve(element);
      delete element.dataset.revealState;
      running.get(element)?.revert();
      running.delete(element);
    };

    function showFocused(event: FocusEvent) {
      if (!(event.target instanceof HTMLElement)) return;
      const element = event.target.closest<HTMLElement>(revealSelector);
      if (element && items.includes(element)) showImmediately(element);
    }

    function stopMotion() {
      observer.disconnect();
      items.forEach(showImmediately);
    }

    function onMotionPreferenceChange(event: MediaQueryListEvent) {
      if (event.matches) stopMotion();
    }

    for (const element of items) {
      element.dataset.revealState = "waiting";
      observer.observe(element);
    }
    main.addEventListener("focusin", showFocused);
    reduced.addEventListener("change", onMotionPreferenceChange);

    return () => {
      stopMotion();
      main.removeEventListener("focusin", showFocused);
      reduced.removeEventListener("change", onMotionPreferenceChange);
    };
  }, [cssOnly]);

  return cssOnly ? null : (
    <Script src={`${basePath}/vendor/anime-4.5.0.umd.min.js`} strategy="afterInteractive" />
  );
}

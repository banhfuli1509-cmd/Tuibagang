"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import type { Locale } from "@/lib/i18n";

const basePath = process.env.NEXT_PUBLIC_PAGES_BASE_PATH ?? "";

const SLIDES = [
  {
    id: "slide-cover",
    src: `${basePath}/tuibagang-cover.png`,
    alt: "Ảnh bìa Túi Ba Gang Central Hotel",
    width: 1200,
    height: 800,
    shortLabel: "Ảnh bìa khách sạn",
    caption: "Túi Ba Gang Central Hotel",
    sourceLabel: "Ảnh Facebook chính thức",
    sourceHref: "https://www.facebook.com/profile.php?id=100093616328959",
  },
  {
    id: "slide-hotel",
    src: `${basePath}/khach-san-01.png`,
    alt: "Khách sạn Túi Ba Gang Central Hotel",
    width: 1200,
    height: 800,
    shortLabel: "Ngoại cảnh khách sạn",
    caption: "Ngoại cảnh khách sạn",
    sourceLabel: "Ảnh khách sạn",
    sourceHref: "https://www.facebook.com/profile.php?id=100093616328959",
  },
  {
    id: "slide-lobby",
    src: `${basePath}/sanh-01.png`,
    alt: "Sảnh lễ tân Túi Ba Gang Central Hotel",
    width: 1200,
    height: 800,
    shortLabel: "Sảnh khách sạn",
    caption: "Sảnh và khu lễ tân",
    sourceLabel: "Ảnh khách sạn",
    sourceHref: "https://www.facebook.com/profile.php?id=100093616328959",
  },
] as const;

export function HeroSlider({ locale = "vi" }: { locale?: Locale }) {
  const isEn = locale === "en";
  const [index, setIndex] = useState(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const activeSlide = SLIDES[index];

  const goTo = (nextIndex: number) => {
    const total = SLIDES.length;
    setIndex(((nextIndex % total) + total) % total);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      goTo(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goTo(SLIDES.length - 1);
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = event.changedTouches[0];
    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      goTo(dx < 0 ? index + 1 : index - 1);
    }
  };

  return (
    <div
      className="hero-art"
      role="region"
      aria-roledescription="carousel"
      aria-label={isEn ? "Tui Ba Gang Central Hotel photos" : "Hình ảnh Túi Ba Gang Central Hotel"}
      onKeyDown={handleKeyDown}
    >
      <figure className="hero-slider-figure">
        <div className="hero-slider-media">
          <div
            className="hero-slider-viewport"
            tabIndex={0}
            aria-label={isEn ? "Featured photo frame, use left or right arrow keys to switch" : "Khung ảnh nổi bật, dùng phím mũi tên trái hoặc phải để chuyển ảnh"}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="hero-slider-frame">
              <div
                className="hero-slider-track"
                style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
              >
                {SLIDES.map((slide, slideIndex) => {
                  const isActive = slideIndex === index;
                  return (
                    <div
                      key={slide.id}
                      id={slide.id}
                      className={`hero-slider-slide${isActive ? " is-active" : ""}`}
                      role="group"
                      aria-roledescription="slide"
                      aria-label={`${slideIndex + 1} trên ${SLIDES.length}: ${slide.shortLabel}`}
                      aria-hidden={!isActive}
                    >
                      <Image
                        src={slide.src}
                        alt={slide.alt}
                        width={slide.width}
                        height={slide.height}
                        sizes="(max-width: 52rem) 100vw, 55vw"
                        loading={slideIndex === 0 ? "eager" : "lazy"}
                        fetchPriority={slideIndex === 0 ? "high" : "low"}
                        decoding={slideIndex === 0 ? "sync" : undefined}
                        unoptimized
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="hero-slider-controls">
            <div className="hero-slider-nav">
              <button
                type="button"
                className="hero-slider-btn"
                onClick={() => goTo(index - 1)}
                aria-label={isEn ? "Previous photo" : "Ảnh trước"}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M10 3.5L5.5 8L10 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                className="hero-slider-btn"
                onClick={() => goTo(index + 1)}
                aria-label={isEn ? "Next photo" : "Ảnh tiếp theo"}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>

            <p className="hero-slider-status sr-only" aria-live="polite" aria-atomic="true">
              Khung {index + 1} / {SLIDES.length}: {activeSlide.shortLabel}
            </p>
          </div>
        </div>

        <figcaption className="hero-slider-caption">
          <a
            href={activeSlide.sourceHref}
            aria-label={`${activeSlide.caption} — ${activeSlide.sourceLabel}`}
          >
            {isEn
              ? ["Tui Ba Gang Central Hotel cover", "Hotel exterior", "Hotel lobby"][index]
              : `${activeSlide.caption} · ${activeSlide.sourceLabel}`}
          </a>
        </figcaption>
      </figure>
    </div>
  );
}

"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";

const basePath = process.env.NEXT_PUBLIC_PAGES_BASE_PATH ?? "";

const SLIDES = [
  {
    id: "slide-a10",
    src: `${basePath}/a10-anh-2026-10-08.jpg`,
    alt: "Quầy lễ tân Túi Ba Gang Central Hotel tại Đà Lạt",
    width: 640,
    height: 427,
    shortLabel: "Quầy lễ tân (hero tạm)",
    caption: "Quầy lễ tân Túi Ba Gang Central Hotel (ảnh hero tạm)",
    sourceLabel: "Nguồn Instagram",
    sourceHref: "https://www.instagram.com/p/DeQyZ_3H-t9/",
  },
  {
    id: "slide-ho-xuan-huong",
    src: `${basePath}/ho-xuan-huong.webp`,
    mobileSrc: `${basePath}/ho-xuan-huong-768.webp`,
    alt: "Cảnh Hồ Xuân Hương ở trung tâm Đà Lạt",
    width: 1440,
    height: 1080,
    shortLabel: "Hồ Xuân Hương, Đà Lạt",
    caption: "Hồ Xuân Hương, Đà Lạt",
    sourceLabel: "Ảnh Diane Selwyn",
    sourceHref: "https://commons.wikimedia.org/wiki/File:Xuan_Huong_Lake_05.jpg",
  },
] as const;

export function HeroSlider() {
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
      aria-label="Hình ảnh Túi Ba Gang Central Hotel"
      onKeyDown={handleKeyDown}
    >
      <figure className="hero-slider-figure">
        <div
          className="hero-slider-viewport"
          tabIndex={0}
          aria-label="Khung ảnh nổi bật, dùng phím mũi tên trái hoặc phải để chuyển ảnh"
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
                    {"mobileSrc" in slide ? (
                      <picture>
                        <source media="(max-width: 52rem)" srcSet={slide.mobileSrc} />
                        <Image
                          src={slide.src}
                          alt={slide.alt}
                          width={slide.width}
                          height={slide.height}
                          sizes="(max-width: 52rem) 100vw, 55vw"
                          loading={slideIndex === 0 ? "eager" : "lazy"}
                          unoptimized
                        />
                      </picture>
                    ) : (
                      <Image
                        src={slide.src}
                        alt={slide.alt}
                        width={slide.width}
                        height={slide.height}
                        sizes="(max-width: 52rem) 100vw, 55vw"
                        loading="eager"
                        fetchPriority="high"
                        unoptimized
                      />
                    )}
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
              aria-label="Ảnh trước"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M10 3.5L5.5 8L10 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Trước</span>
            </button>
            <button
              type="button"
              className="hero-slider-btn"
              onClick={() => goTo(index + 1)}
              aria-label="Ảnh tiếp theo"
            >
              <span>Sau</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <div className="hero-slider-dots" role="group" aria-label="Chọn khung ảnh">
            {SLIDES.map((slide, slideIndex) => {
              const isSelected = slideIndex === index;
              return (
                <button
                  key={slide.id}
                  type="button"
                  className={`hero-slider-dot${isSelected ? " is-active" : ""}`}
                  aria-pressed={isSelected}
                  aria-label={`Khung ${slideIndex + 1}: ${slide.shortLabel}`}
                  onClick={() => goTo(slideIndex)}
                >
                  <span className="hero-slider-dot-mark" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <p className="hero-slider-status" aria-live="polite" aria-atomic="true">
            Khung {index + 1} / {SLIDES.length}
          </p>
        </div>

        <figcaption className="hero-slider-caption">
          {activeSlide.caption} ·{" "}
          <a href={activeSlide.sourceHref}>{activeSlide.sourceLabel}</a>
        </figcaption>
      </figure>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ProductImage } from "@/components/product-image";

export type HeroSlide = {
  id: string;
  href: string;
  kicker?: string;
  title: string;
  body: string;
  cta: string;
  theme: "prices" | "xmas";
  photos: { id: string; image?: string; accent: string }[];
};

export function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (slides.length < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  return (
    <div
      className="bento-hero-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Homepage highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="hero-track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {slides.map((slide, slideIndex) => (
          <Link
            key={slide.id}
            href={slide.href}
            className={`bento-card bento-hero${slide.theme === "xmas" ? " is-xmas" : ""}`}
            aria-hidden={slideIndex !== index}
            tabIndex={slideIndex === index ? 0 : -1}
          >
            {slide.theme === "xmas" ? <XmasGlow /> : null}
            <div className="bento-copy">
              {slide.kicker ? <p className="hero-kicker">{slide.kicker}</p> : null}
              <h1>{slide.title}</h1>
              <p>{slide.body}</p>
            </div>
            <span className={`shop-pill${slide.theme === "xmas" ? " xmas" : ""}`}>{slide.cta}</span>
            <span className="hero-stack" aria-hidden="true">
              {slide.photos.map((photo) => (
                <span key={photo.id} className="bento-photo">
                  {photo.image ? <ProductImage src={photo.image} sizes="180px" /> : <i style={{ background: photo.accent }} />}
                </span>
              ))}
            </span>
          </Link>
        ))}
      </div>
      {slides.length > 1 ? (
        <div className="hero-dots">
          {slides.map((slide, slideIndex) => (
            <button
              key={slide.id}
              type="button"
              className={slideIndex === index ? "is-on" : undefined}
              aria-label={slide.title}
              aria-current={slideIndex === index ? "true" : undefined}
              onClick={() => setIndex(slideIndex)}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

function XmasGlow() {
  return (
    <span className="xmas-glow" aria-hidden="true">
      <span className="xmas-flake" />
      <span className="xmas-flake" />
      <span className="xmas-flake" />
      <span className="xmas-flake" />
    </span>
  );
}

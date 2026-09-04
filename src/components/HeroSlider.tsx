"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { slides } from "@/lib/site";

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((dir: number) => {
    setIndex((i) => (i + dir + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce || paused) return;
    const id = window.setInterval(() => go(1), 6500);
    return () => window.clearInterval(id);
  }, [go, paused]);

  const slide = slides[index];

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="Fotografie z výuky"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="hero-frame">
        {slides.map((s, i) => (
          <Image
            key={s.src}
            src={s.src}
            alt={s.alt}
            width={978}
            height={304}
            priority={i === 0}
            sizes="100vw"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
      <div className="hero-caption">
        <div className="wrap hero-caption-row">
          <p>{slide.caption}</p>
          <div className="hero-controls">
            <div className="hero-dots" role="tablist" aria-label="Snímky">
              {slides.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  aria-label={`Snímek ${i + 1}: ${s.caption}`}
                  aria-current={i === index}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
            <button
              type="button"
              className="hero-btn"
              aria-label="Předchozí"
              onClick={() => go(-1)}
            >
              ‹
            </button>
            <button
              type="button"
              className="hero-btn"
              aria-label="Další"
              onClick={() => go(1)}
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { formatINR, getCategoryBannerSlides } from "@/data/products";

export default function Hero() {
  const slides = getCategoryBannerSlides();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const count = slides.length;

  const go = useCallback(
    (dir: number) => {
      if (count === 0) return;
      setIndex((i) => (i + dir + count) % count);
    },
    [count],
  );

  useEffect(() => {
    if (count < 2 || paused) return;
    const id = setInterval(() => go(1), 5500);
    return () => clearInterval(id);
  }, [count, go, paused, index]);

  if (count === 0) return null;

  const slide = slides[index];
  const { category, fromPrice, count: productCount } = slide;

  return (
    <section
      aria-label="Shop by category"
      className="relative overflow-hidden bg-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.changedTouches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        if (dx > 40) go(-1);
        if (dx < -40) go(1);
        touchStartX.current = null;
      }}
    >
      <div className="site-width relative">
        <Link
          href={`/categories/${category.slug}`}
          className="group grid min-h-[320px] grid-cols-1 items-center gap-4 py-6 md:min-h-[400px] md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-8 md:py-8 lg:min-h-[440px]"
        >
          <div className="flex items-center justify-center bg-white px-6 py-2 md:px-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={category.id}
              src={category.image}
              alt={category.name}
              className="h-auto max-h-[180px] w-auto max-w-full object-contain animate-[fadeIn_0.55s_ease] sm:max-h-[240px] md:max-h-[320px] lg:max-h-[360px]"
            />
          </div>

          <div className="flex flex-col justify-center px-1 pb-10 text-center md:pb-0 md:text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
              Shop the collection
            </p>
            <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-[var(--ink)] sm:text-4xl">
              {category.name}
            </h1>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--muted)] md:text-base md:mx-0 mx-auto">
              {category.description}
            </p>
            {fromPrice > 0 && (
              <p className="mt-4 text-lg font-semibold tabular-nums text-[var(--ink)]">
                From {formatINR(fromPrice)}
                <span className="ml-2 text-sm font-medium text-[var(--muted)]">
                  · {productCount} {productCount === 1 ? "product" : "products"}
                </span>
              </p>
            )}
            <span className="mt-6 inline-flex items-center justify-center self-center rounded-full bg-[var(--brand)] px-6 py-3 text-sm font-semibold text-white transition group-hover:shadow-lg md:self-start">
              Shop {category.name}
            </span>
          </div>
        </Link>
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous category"
            onClick={() => go(-1)}
            className="absolute left-3 top-[38%] z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/35 text-lg text-[var(--ink)] shadow-sm backdrop-blur-sm transition hover:bg-white/60 sm:left-5 md:h-10 md:w-10"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next category"
            onClick={() => go(1)}
            className="absolute right-3 top-[38%] z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/35 text-lg text-[var(--ink)] shadow-sm backdrop-blur-sm transition hover:bg-white/60 sm:right-5 md:h-10 md:w-10"
          >
            ›
          </button>
          <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center gap-2">
            {slides.map((item, i) => (
              <button
                key={item.category.id}
                type="button"
                aria-label={`Go to ${item.category.name}`}
                aria-current={i === index ? true : undefined}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index
                    ? "w-7 bg-[var(--brand)]"
                    : "w-2 bg-black/20 hover:bg-black/35"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

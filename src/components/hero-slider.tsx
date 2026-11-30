"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { heroSlides } from "@/data/catalog";

export function HeroSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;

    const interval = window.setInterval(() => {
      setActive((current) => (current + 1) % heroSlides.length);
    }, 5500);

    return () => window.clearInterval(interval);
  }, [paused]);

  function goTo(index: number) {
    setActive((index + heroSlides.length) % heroSlides.length);
  }

  return (
    <section
      aria-label="Featured wine collections"
      aria-roledescription="carousel"
      className="mx-auto w-full max-w-[1600px] px-4 pt-4 sm:px-6 sm:pt-5 lg:px-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="relative h-[220px] overflow-hidden rounded-xl bg-zinc-200 sm:h-[300px] lg:h-[340px]">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.title}
            className={`absolute inset-0 transition-opacity duration-700 ${
              index === active ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            aria-hidden={index !== active}
          >
            <Image
              src={slide.image}
              alt=""
              fill
              priority={index === 0}
              sizes="(max-width: 1600px) 100vw, 1600px"
              className="object-cover"
              style={{ objectPosition: slide.imagePosition }}
            />
            <div className="absolute inset-0 bg-black/5" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-14 text-center text-white sm:px-20">
              <h2 className="font-display text-[28px] leading-tight font-normal tracking-tight sm:text-[34px] lg:text-[40px]">
                {slide.title}
              </h2>
              <div className="my-2.5 h-px w-24 bg-white/70 sm:my-3 sm:w-32" />
              <p className="text-[11px] sm:text-sm lg:text-base">{slide.description}</p>
              <Link
                href={slide.href}
                tabIndex={index === active ? 0 : -1}
                className="mt-3 rounded-sm bg-[#243247] px-5 py-2.5 text-[11px] font-bold tracking-wide text-white transition-colors hover:bg-store-purple sm:mt-4 sm:px-6 sm:text-xs"
              >
                {slide.cta}
              </Link>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={() => goTo(active - 1)}
          className="absolute top-1/2 left-2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80 sm:left-4 sm:h-11 sm:w-11"
          aria-label="Previous slide"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path d="m14 6-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => goTo(active + 1)}
          className="absolute top-1/2 right-2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80 sm:right-4 sm:h-11 sm:w-11"
          aria-label="Next slide"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path d="m10 6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <div className="flex justify-center gap-2 py-3">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            onClick={() => goTo(index)}
            className={`h-2 rounded-full transition-all ${
              index === active ? "w-7 bg-store-purple" : "w-2 bg-zinc-300 hover:bg-zinc-400"
            }`}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === active ? "true" : undefined}
          />
        ))}
      </div>
    </section>
  );
}

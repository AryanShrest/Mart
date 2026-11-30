"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ProductCard } from "@/components/product-card";
import type { Product } from "@/data/catalog";

type ProductCarouselProps = {
  id: string;
  title: string;
  products: Product[];
  layout?: "default" | "product-detail";
};

export function ProductCarousel({
  id,
  title,
  products,
  layout = "default",
}: ProductCarouselProps) {
  const isProductDetail = layout === "product-detail";
  const viewport = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;

    function update() {
      if (!element) return;
      setCanScrollLeft(element.scrollLeft > 2);
      setCanScrollRight(
        element.scrollLeft + element.clientWidth < element.scrollWidth - 2,
      );
    }

    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  function scroll(direction: -1 | 1) {
    const element = viewport.current;
    if (!element) return;

    const card = element.querySelector("article");
    const distance = (card?.clientWidth ?? element.clientWidth) + 20;
    element.scrollBy({ left: direction * distance, behavior: "smooth" });
  }

  return (
    <section
      id={id}
      className={`mx-auto w-full scroll-mt-6 px-4 py-6 sm:px-6 sm:py-8 lg:py-9 ${
        isProductDetail
          ? "max-w-[1800px] lg:px-[88px] lg:py-12"
          : "max-w-[1600px] lg:px-8"
      }`}
    >
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-xl font-bold tracking-tight text-zinc-900 sm:text-2xl lg:text-[26px]">
          {title}
        </h2>
        <Link
          href="/products"
          className="shrink-0 text-sm font-medium text-store-purple hover:underline"
        >
          View all
        </Link>
      </div>

      <div className="relative">
        <div
          ref={viewport}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2"
        >
          {products.map((product) => (
            <div
              key={product.id}
              className={`w-[calc(50%-10px)] shrink-0 snap-start sm:w-[47%] ${
                isProductDetail ? "lg:w-[calc(20%-16px)]" : "lg:w-[calc(25%-15px)]"
              }`}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scroll(-1)}
          disabled={!canScrollLeft}
          className="absolute top-1/2 left-2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-sm transition-colors hover:bg-zinc-50 disabled:cursor-default disabled:opacity-0 sm:left-0 sm:h-11 sm:w-11 sm:-translate-x-1/2"
          aria-label={`Scroll ${title} left`}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path d="m14 6-6 6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => scroll(1)}
          disabled={!canScrollRight}
          className="absolute top-1/2 right-2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-sm transition-colors hover:bg-zinc-50 disabled:cursor-default disabled:opacity-0 sm:right-0 sm:h-11 sm:w-11 sm:translate-x-1/2"
          aria-label={`Scroll ${title} right`}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path d="m10 6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  );
}

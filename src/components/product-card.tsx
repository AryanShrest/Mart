"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart-provider";
import { formatPrice, productImageDescription, type Product } from "@/data/catalog";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timeout = window.setTimeout(() => setAdded(false), 1600);
    return () => window.clearTimeout(timeout);
  }, [added]);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-zinc-200 bg-transparent">
      <Link
        href={`/product/${product.slug}`}
        className="relative block h-48 bg-transparent outline-none focus-visible:ring-2 focus-visible:ring-store-purple focus-visible:ring-inset sm:h-56"
        aria-label={`View ${product.name}`}
      >
        <Image
          src={product.image}
          alt={productImageDescription(product)}
          fill
          sizes="(max-width: 640px) 46vw, (max-width: 1024px) 47vw, 25vw"
          className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03] sm:p-4"
        />
      </Link>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <h3 className="min-h-10 text-sm leading-5 font-semibold text-zinc-900 sm:min-h-11 sm:text-[15px]">
          <Link
            href={`/product/${product.slug}`}
            className="outline-none transition-colors group-hover:text-store-purple focus-visible:text-store-purple"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 min-h-8 text-[11px] leading-4 text-zinc-500 sm:line-clamp-1 sm:min-h-4">
          {product.description}
        </p>

        {product.ratings.length > 0 && (
          <div className="mt-2.5 flex min-h-6 flex-wrap gap-1.5">
            {product.ratings.map((rating) => (
              <span
                key={rating.source}
                className="inline-flex items-center gap-1 rounded bg-zinc-100 px-1.5 py-0.5 text-[9px] text-zinc-600"
              >
                <strong className="flex h-3.5 w-3.5 items-center justify-center rounded-sm bg-store-purple text-[7px] font-bold text-white">
                  {rating.score}
                </strong>
                {rating.source}
              </span>
            ))}
          </div>
        )}

        <div className="mt-3 mb-3 flex items-baseline gap-2">
          {product.compareAtPrice && (
            <span className="text-xs text-zinc-400 line-through sm:text-sm">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
          <span className="text-[15px] font-bold text-red-600">
            {formatPrice(product.price)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            addItem(product);
            setAdded(true);
          }}
          className={`mt-auto min-h-11 w-full rounded-md px-4 py-2 text-[11px] font-semibold tracking-wide text-white transition-colors sm:text-xs ${
            added ? "bg-emerald-600" : "bg-store-purple hover:bg-store-purple-dark"
          }`}
          aria-live="polite"
        >
          {added ? "ADDED TO CART" : "ADD TO CART"}
        </button>
      </div>
    </article>
  );
}

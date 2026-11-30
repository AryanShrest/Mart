"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart-provider";
import { ProductCarousel } from "@/components/product-carousel";
import { formatPrice, productImageDescription, type Product } from "@/data/catalog";

export function ProductDetail({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const [shareNotice, setShareNotice] = useState("");
  const savings = product.compareAtPrice ? product.compareAtPrice - product.price : 0;
  const savingsPercent = product.compareAtPrice
    ? Math.round((savings / product.compareAtPrice) * 100)
    : 0;
  const vintage = product.name.match(/\b(?:19|20)\d{2}\b/)?.[0] ?? "—";

  useEffect(() => {
    if (!added) return;
    const timeout = window.setTimeout(() => setAdded(false), 1600);
    return () => window.clearTimeout(timeout);
  }, [added]);

  useEffect(() => {
    if (!shareNotice) return;
    const timeout = window.setTimeout(() => setShareNotice(""), 2200);
    return () => window.clearTimeout(timeout);
  }, [shareNotice]);

  async function shareProduct() {
    try {
      if (navigator.share) {
        await navigator.share({ title: product.name, url: window.location.href });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setShareNotice("Product link copied");
      } else {
        setShareNotice("Copy the page URL to share this product");
      }
    } catch {
      setShareNotice("Sharing was cancelled");
    }
  }

  const details = [
    { label: "Varietal", value: product.subcategory ?? product.category },
    { label: "Category", value: product.category },
    { label: "Vintage", value: vintage },
    { label: "SKU", value: `MART-${product.id.toUpperCase()}` },
  ];

  return (
    <main className="min-h-[60vh] bg-store-bg">
      <div className="mx-auto w-full max-w-[1800px] px-4 py-8 sm:px-6 sm:py-10 lg:px-[88px] lg:pt-40 lg:pb-28 xl:pt-[180px]">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:items-start lg:gap-x-[72px] lg:gap-y-0">
          <div className="flex min-w-0 flex-col gap-3 sm:gap-8 lg:col-start-1 lg:row-start-1">
            <div className="relative mx-auto h-64 w-full max-w-[220px] overflow-hidden rounded-lg bg-transparent sm:h-auto sm:max-w-[340px] sm:aspect-[3/4] lg:mx-0 lg:h-[560px] lg:max-w-none lg:aspect-auto lg:rounded-2xl">
              <Image
                src={product.image}
                alt={productImageDescription(product)}
                fill
                priority
                sizes="(max-width: 640px) 220px, (max-width: 819px) 340px, 900px"
                className="object-contain p-3 sm:p-8 lg:p-6"
              />
              <button
                type="button"
                onClick={shareProduct}
                aria-label="Share product"
                className="absolute right-2 bottom-2 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-zinc-200 bg-white/95 text-zinc-600 shadow-sm transition-colors hover:text-store-purple sm:right-3 sm:bottom-3 lg:right-5 lg:bottom-5 lg:h-[54px] lg:w-[54px]"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none">
                  <circle cx="18" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.7" />
                  <circle cx="6" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.7" />
                  <circle cx="18" cy="19" r="2.5" stroke="currentColor" strokeWidth="1.7" />
                  <path d="m8.2 10.8 7.6-4.5M8.2 13.2l7.6 4.5" stroke="currentColor" strokeWidth="1.7" />
                </svg>
              </button>
              {shareNotice && (
                <p role="status" className="absolute right-2 bottom-14 rounded-md bg-zinc-900 px-3 py-2 text-xs text-white shadow-sm sm:right-3 sm:bottom-16 lg:right-5 lg:bottom-[76px]">
                  {shareNotice}
                </p>
              )}
            </div>

            {product.imageCredit && (
              <p className="mx-auto w-full max-w-[340px] text-[10px] leading-4 text-zinc-500 lg:mx-0 lg:max-w-[560px] lg:pl-2">
                Image:{" "}
                <a
                  href={product.imageCredit.source}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-store-purple hover:underline"
                >
                  {product.imageCredit.artist}
                </a>
                {" · "}
                {product.imageCredit.licenseUrl ? (
                  <a
                    href={product.imageCredit.licenseUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-store-purple hover:underline"
                  >
                    {product.imageCredit.license}
                  </a>
                ) : (
                  product.imageCredit.license
                )}
                {product.imageCredit.modifications
                  ? ` · ${product.imageCredit.modifications}`
                  : ""}
              </p>
            )}
          </div>

          <div className="flex min-w-0 flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-3.5 shadow-sm sm:gap-5 sm:p-5 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:gap-8 lg:self-start lg:rounded-2xl lg:p-8">
            <header className="space-y-1 sm:space-y-2 lg:space-y-3">
              <h1 className="text-balance text-xl leading-tight font-semibold text-zinc-900 sm:text-2xl lg:text-[30px] lg:leading-[1.2]">
                {product.name}
              </h1>
              <p className="text-sm text-zinc-500 sm:text-[15px] sm:leading-6 lg:text-[17px] lg:leading-[26px]">
                {product.description}
              </p>
            </header>

            {product.ratings.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                {product.ratings.map((rating) => (
                  <span key={rating.source} className="inline-flex items-center gap-1.5 text-xs text-zinc-500 lg:gap-2 lg:text-sm">
                    <strong className="flex h-5 min-w-5 items-center justify-center rounded-full bg-store-purple px-1 text-[10px] font-bold text-white lg:h-8 lg:min-w-8 lg:text-xs">
                      {rating.score}
                    </strong>
                    {rating.source}
                  </span>
                ))}
              </div>
            )}

            <div className="space-y-3 sm:space-y-4">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-2xl font-bold text-store-purple sm:text-3xl lg:text-[40px] lg:leading-none">
                  {formatPrice(product.price)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-sm text-zinc-400 line-through sm:text-base lg:text-[19px]">
                    {formatPrice(product.compareAtPrice)}
                  </span>
                )}
              </div>
              {savings > 0 && (
                <p className="flex flex-wrap items-center gap-2 text-xs font-medium text-emerald-700 lg:text-sm">
                  <span className="rounded-full bg-store-purple/10 px-2.5 py-1 font-bold text-store-purple">
                    OFFER
                  </span>
                  Save {formatPrice(savings)} ({savingsPercent}%) on this item.
                </p>
              )}

              <div className="flex items-stretch gap-2 lg:gap-2 wide:gap-3">
                <div className="flex h-11 shrink-0 items-center overflow-hidden rounded-md bg-store-purple text-white sm:h-auto sm:py-3 lg:h-[60px] lg:rounded-lg lg:py-0">
                  <button
                    type="button"
                    onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                    className="flex h-full w-9 cursor-pointer items-center justify-center text-lg hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40 sm:w-10 lg:w-8 wide:w-20 wide:text-2xl"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    min={1}
                    max={99}
                    value={quantity}
                    onChange={(event) => {
                      const next = Number(event.target.value);
                      setQuantity(Number.isFinite(next) ? Math.min(99, Math.max(1, Math.floor(next))) : 1);
                    }}
                    aria-label="Quantity"
                    className="h-full w-9 appearance-none bg-transparent text-center text-sm font-semibold outline-none sm:w-10 lg:w-8 lg:text-base wide:w-20 wide:text-lg [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  />
                  <button
                    type="button"
                    onClick={() => setQuantity((current) => Math.min(99, current + 1))}
                    disabled={quantity >= 99}
                    aria-label="Increase quantity"
                    className="flex h-full w-9 cursor-pointer items-center justify-center text-lg hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40 sm:w-10 lg:w-8 wide:w-20 wide:text-2xl"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addItem(product, quantity);
                    setAdded(true);
                  }}
                  aria-live="polite"
                  className={`flex h-11 min-w-0 flex-1 cursor-pointer items-center justify-center rounded-md px-3 text-sm font-semibold text-white shadow-sm transition-colors sm:h-auto sm:py-3 lg:h-[60px] lg:rounded-lg lg:px-2 lg:py-0 lg:text-base wide:px-3 wide:text-[19px] ${
                    added ? "bg-emerald-600" : "bg-store-purple hover:bg-store-purple-dark"
                  }`}
                >
                  {added ? "Added to Cart" : "Add to Cart"}
                </button>

                <button
                  type="button"
                  onClick={() => setWishlisted((current) => !current)}
                  aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                  aria-pressed={wishlisted}
                  className={`flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-md border transition-colors sm:h-auto sm:w-12 sm:py-3 lg:h-[60px] lg:w-10 lg:rounded-lg lg:py-0 wide:w-16 ${
                    wishlisted
                      ? "border-store-purple bg-store-purple/10 text-store-purple"
                      : "border-zinc-200 text-zinc-500 hover:border-store-purple hover:text-store-purple"
                  }`}
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill={wishlisted ? "currentColor" : "none"}>
                    <path d="M20.8 5.7a5.4 5.4 0 0 0-7.6 0L12 6.9l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6L12 22l8.8-8.7a5.4 5.4 0 0 0 0-7.6Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>

              <Link href="/cart" className="inline-flex text-xs font-medium text-zinc-500 hover:text-store-purple lg:text-sm">
                View cart
              </Link>
            </div>

            <section className="space-y-2.5 border-t border-zinc-200 pt-3 sm:space-y-4 sm:pt-4 lg:space-y-5 lg:pt-6">
              <h2 className="text-sm font-semibold text-zinc-900 sm:text-base lg:text-[20px]">Product Details</h2>
              <dl className="divide-y divide-zinc-100">
                {details.map((detail) => (
                  <div key={detail.label} className="grid grid-cols-[35%_1fr] gap-3 px-2.5 py-2 text-xs sm:p-3 sm:text-sm lg:p-6 lg:text-[16px]">
                    <dt className="text-zinc-500">{detail.label}</dt>
                    <dd className="min-w-0 font-medium text-store-purple">{detail.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          <div className="mt-8 space-y-10 border-t border-zinc-300 pt-8 sm:mt-10 sm:pt-10 lg:col-start-1 lg:row-start-2 lg:mt-4 lg:space-y-12 lg:pt-6">
            <section className="space-y-2 sm:space-y-3">
              <h2 className="text-lg font-semibold text-zinc-900 sm:text-xl lg:text-[26px]">Description</h2>
              <p className="max-w-[760px] text-sm leading-6 text-zinc-600 sm:text-[15px] sm:leading-7 lg:text-[17px] lg:leading-7">
                {product.description}
              </p>
            </section>

            {product.ratings.length > 0 && (
              <section className="space-y-3 sm:space-y-4 lg:space-y-5">
                <h2 className="text-lg font-semibold text-zinc-900 sm:text-xl lg:text-[26px]">Professional Ratings</h2>
                <div className="divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 bg-white/60">
                  {product.ratings.map((rating) => (
                    <div key={rating.source} className="flex items-center gap-3 p-3 sm:p-4 lg:gap-4 lg:p-5">
                      <strong className="flex h-9 min-w-9 items-center justify-center rounded-full bg-store-purple px-2 text-sm font-bold text-white lg:h-11 lg:min-w-11 lg:text-base">
                        {rating.score}
                      </strong>
                      <div>
                        <p className="text-sm font-semibold text-zinc-800 lg:text-[17px]">{rating.source}</p>
                        <p className="text-xs text-zinc-500 lg:text-sm">Score {rating.score} / 100</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <ProductCarousel
          id="related-items"
          title="Related items"
          products={relatedProducts}
          layout="product-detail"
        />
      )}
    </main>
  );
}

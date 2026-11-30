"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { formatPrice } from "@/data/catalog";

export default function CartPage() {
  const {
    items,
    ready,
    subtotal,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  if (!ready) {
    return (
      <main className="min-h-[50vh] bg-store-bg px-4 py-16">
        <div className="mx-auto max-w-5xl text-sm text-zinc-500">Loading cart...</div>
      </main>
    );
  }

  return (
    <main className="min-h-[60vh] bg-store-bg">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-store-purple uppercase">
              Mart
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Your Cart
            </h1>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-sm font-medium text-zinc-500 hover:text-store-purple"
            >
              Clear cart
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="mt-10 rounded-xl border border-dashed border-zinc-300 bg-white px-6 py-16 text-center">
            <h2 className="text-xl font-semibold">Your cart is empty</h2>
            <p className="mt-2 text-sm text-zinc-500">
              Add a bottle from our collection to get started.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex rounded-md bg-store-purple px-6 py-3 text-sm font-semibold text-white hover:bg-store-purple-dark"
            >
              Browse products
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_340px]">
            <div className="space-y-4">
              {items.map(({ product, quantity }) => (
                <article
                  key={product.id}
                  className="flex gap-4 rounded-lg border border-zinc-200 bg-white p-4 sm:gap-6 sm:p-5"
                >
                  <Link
                    href={`/product/${product.slug}`}
                    className="relative h-32 w-24 shrink-0 bg-zinc-50"
                    aria-label={`View ${product.name}`}
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="96px"
                      className="object-contain p-2"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <h2 className="text-sm leading-6 font-semibold sm:text-base">
                      <Link href={`/product/${product.slug}`} className="hover:text-store-purple">
                        {product.name}
                      </Link>
                    </h2>
                    <p className="mt-1 text-sm font-bold text-red-600">
                      {formatPrice(product.price)}
                    </p>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                      <div className="inline-flex items-center rounded-md border border-zinc-300">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="h-9 w-9 text-lg text-zinc-600 hover:bg-zinc-50"
                          aria-label={`Decrease quantity of ${product.name}`}
                        >
                          −
                        </button>
                        <span className="w-9 text-center text-sm font-semibold">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="h-9 w-9 text-lg text-zinc-600 hover:bg-zinc-50"
                          aria-label={`Increase quantity of ${product.name}`}
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        className="text-xs font-medium text-zinc-500 hover:text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <aside className="h-fit rounded-lg border border-zinc-200 bg-white p-6">
              <h2 className="text-lg font-semibold">Order Summary</h2>
              <div className="mt-6 flex items-center justify-between text-sm text-zinc-600">
                <span>Subtotal</span>
                <span className="text-lg font-bold text-zinc-900">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <p className="mt-3 text-xs leading-5 text-zinc-500">
                Taxes, delivery fees, and checkout will be configured with the
                Supabase backend.
              </p>
              <Link
                href="/products"
                className="mt-6 flex w-full items-center justify-center rounded-md bg-store-purple px-5 py-3 text-sm font-semibold text-white hover:bg-store-purple-dark"
              >
                Continue shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

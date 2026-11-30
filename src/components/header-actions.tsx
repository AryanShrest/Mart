"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";

function UserIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 wide:h-7 wide:w-7" fill="none">
      <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.7" />
      <path d="M5.5 20a6.5 6.5 0 0 1 13 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 wide:h-7 wide:w-7" fill="none">
      <path d="M20.8 5.7a5.4 5.4 0 0 0-7.6 0L12 6.9l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6L12 22l8.8-8.7a5.4 5.4 0 0 0 0-7.6Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 wide:h-7 wide:w-7" fill="none">
      <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.6L20.5 8H6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="10" cy="20" r="1.2" fill="currentColor" />
      <circle cx="18" cy="20" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function HeaderActions() {
  const { count, ready } = useCart();
  const itemLabel = `${ready ? count : 0} ${count === 1 ? "item" : "items"}`;

  return (
    <div className="flex shrink-0 items-center gap-1 sm:gap-8">
      <Link
        href="/login"
        aria-label="Sign in or register"
        title="Sign in or register"
        className="flex h-12 items-center gap-2 rounded-md px-2 text-zinc-700 transition-colors hover:text-store-purple sm:px-3 wide:h-16 wide:px-5"
      >
        <UserIcon />
        <span className="hidden text-sm font-medium wide:inline">Sign in</span>
      </Link>
      <Link
        href="/login"
        aria-label="Wishlist, sign in required"
        title="Sign in to use your wishlist"
        className="flex h-12 w-12 items-center justify-center rounded-md text-zinc-700 transition-colors hover:text-store-purple sm:w-14 wide:h-16 wide:w-16"
      >
        <HeartIcon />
      </Link>
      <Link
        href="/cart"
        aria-label={`Cart, ${itemLabel}`}
        title="View cart"
        className="relative flex h-12 w-12 items-center justify-center rounded-md text-zinc-700 transition-colors hover:text-store-purple sm:w-14 wide:h-16 wide:w-16"
      >
        <CartIcon />
        {ready && count > 0 && (
          <span className="absolute top-0 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-store-purple px-1 text-[10px] leading-none font-bold text-white">
            {count}
          </span>
        )}
      </Link>
    </div>
  );
}

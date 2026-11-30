"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function ProductPromotionBar() {
  const pathname = usePathname();

  if (!pathname.startsWith("/product/")) return null;

  return (
    <div className="bg-store-purple text-white">
      <div className="mx-auto flex min-h-11 w-full max-w-[1800px] items-center justify-end px-4 py-2 sm:px-6 lg:px-[88px]">
        <Link
          href="/products?category=offers"
          className="inline-flex items-center gap-2 text-xs font-medium transition-opacity hover:opacity-80 sm:text-sm"
        >
          Click here for Latest Promotions
          <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-4 w-4">
            <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </div>
  );
}

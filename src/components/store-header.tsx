import Link from "next/link";
import { CategoryMenu } from "@/components/category-menu";
import { HeaderActions } from "@/components/header-actions";
import { MartLogo } from "@/components/mart-logo";

function SearchIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-7 w-7">
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function StoreHeader() {
  return (
    <header className="bg-white">
      <div className="mx-auto w-full max-w-none px-4 sm:px-6">
        <div className="flex items-center gap-4 py-2 sm:gap-8 sm:py-[25px]">
          <Link href="/" className="flex shrink-0 items-center md:w-[23%]" aria-label="Mart home">
            <MartLogo priority size="header" />
          </Link>

          <form action="/products" className="hidden min-w-0 flex-1 md:block">
            <label className="relative block">
              <span className="sr-only">Search products</span>
              <input
                type="search"
                name="q"
                placeholder="Search products..."
                className="h-[76px] w-full rounded-full border border-zinc-300 bg-white pr-14 pl-8 text-[20px] text-zinc-800 outline-none transition-colors placeholder:text-zinc-400 focus:border-store-purple"
              />
              <span className="absolute top-1/2 right-5 -translate-y-1/2 text-zinc-500">
                <SearchIcon />
              </span>
            </label>
          </form>

          <div className="ml-auto hidden md:block">
            <HeaderActions />
          </div>
          <div className="ml-auto md:hidden">
            <HeaderActions />
          </div>
        </div>
      </div>

      <CategoryMenu />
    </header>
  );
}

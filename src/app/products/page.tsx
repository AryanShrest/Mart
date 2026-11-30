import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { ProductSort } from "@/components/product-sort";
import {
  categories,
  categorySubcategories,
  products,
  subcategorySlug,
} from "@/data/catalog";

export const metadata: Metadata = {
  title: "Shop | Mart",
  description: "Browse the Mart wine and liquor collection.",
};

export const instant = false;

type SearchParams = {
  q?: string | string[];
  category?: string | string[];
  subcategory?: string | string[];
  min?: string | string[];
  max?: string | string[];
  sort?: string | string[];
};

type FilterPanelProps = {
  category: string;
  selectedCategory?: string;
  min: string;
  max: string;
  query: string;
  subcategory: string;
  sort: string;
};

const minimumPrice = Math.floor(Math.min(...products.map((product) => product.price)));
const maximumPrice = Math.ceil(Math.max(...products.map((product) => product.price)));

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function numericFilter(value: string) {
  const parsed = Number(value);
  return value && Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
}

function normalizeSearch(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function FilterPanel({
  category,
  selectedCategory,
  min,
  max,
  query,
  subcategory,
  sort,
}: FilterPanelProps) {
  return (
    <div className="space-y-6">
      <section>
        <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
          <h2 className="text-xs font-bold tracking-[0.12em] text-zinc-900 uppercase">Category</h2>
          <span className="text-xs text-zinc-400">({categories.length})</span>
        </div>
        <div className="mt-3 space-y-1">
          <Link
            href="/products"
            aria-current={!category ? "page" : undefined}
            className={`flex items-center gap-2.5 rounded-md px-2 py-2 text-sm transition-colors ${
              !category ? "bg-store-purple/5 font-semibold text-store-purple" : "text-zinc-600 hover:bg-store-bg hover:text-store-purple"
            }`}
          >
            <span className={`flex h-4 w-4 items-center justify-center rounded-sm border ${!category ? "border-store-purple bg-store-purple text-white" : "border-zinc-300"}`}>
              {!category && (
                <svg aria-hidden="true" viewBox="0 0 12 12" fill="none" className="h-3 w-3">
                  <path d="m2.5 6 2.2 2.2L9.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
            All Products
          </Link>
          {categories.map((item) => {
            const active = selectedCategory === item;
            const href = active
              ? "/products"
              : `/products?category=${encodeURIComponent(item.toLowerCase())}`;
            return (
              <Link
                key={item}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-2.5 rounded-md px-2 py-2 text-sm transition-colors ${
                  active ? "bg-store-purple/5 font-semibold text-store-purple" : "text-zinc-600 hover:bg-store-bg hover:text-store-purple"
                }`}
              >
                <span className={`flex h-4 w-4 items-center justify-center rounded-sm border ${active ? "border-store-purple bg-store-purple text-white" : "border-zinc-300"}`}>
                  {active && (
                    <svg aria-hidden="true" viewBox="0 0 12 12" fill="none" className="h-3 w-3">
                      <path d="m2.5 6 2.2 2.2L9.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
                {item}
              </Link>
            );
          })}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
          <h2 className="text-xs font-bold tracking-[0.12em] text-zinc-900 uppercase">Price</h2>
          <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5 text-zinc-400">
            <path d="m4 10 4-4 4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <form action="/products" className="mt-4 space-y-3">
          {query && <input type="hidden" name="q" value={query} />}
          {category && <input type="hidden" name="category" value={category} />}
          {subcategory && <input type="hidden" name="subcategory" value={subcategory} />}
          {sort !== "featured" && <input type="hidden" name="sort" value={sort} />}
          <div className="flex items-center gap-2">
            <label className="min-w-0 flex-1">
              <span className="sr-only">Minimum price</span>
              <input
                type="number"
                name="min"
                min={0}
                step="0.01"
                defaultValue={min}
                placeholder={`$${minimumPrice}`}
                className="h-10 w-full rounded-md border border-zinc-200 px-3 text-sm outline-none focus:border-store-purple"
              />
            </label>
            <span className="text-xs text-zinc-400">to</span>
            <label className="min-w-0 flex-1">
              <span className="sr-only">Maximum price</span>
              <input
                type="number"
                name="max"
                min={0}
                step="0.01"
                defaultValue={max}
                placeholder={`$${maximumPrice}`}
                className="h-10 w-full rounded-md border border-zinc-200 px-3 text-sm outline-none focus:border-store-purple"
              />
            </label>
          </div>
          <div className="flex items-center justify-between">
            <button type="submit" className="rounded-md bg-store-purple px-4 py-2 text-xs font-semibold text-white hover:bg-store-purple-dark">
              Apply price
            </button>
            {(min || max) && (
              <Link href={category ? `/products?category=${encodeURIComponent(category)}` : "/products"} className="text-xs font-medium text-zinc-500 hover:text-store-purple">
                Reset
              </Link>
            )}
          </div>
        </form>
      </section>
    </div>
  );
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const query = first(params.q)?.trim() ?? "";
  const category = first(params.category)?.trim().toLowerCase() ?? "";
  const subcategory = first(params.subcategory)?.trim() ?? "";
  const min = first(params.min)?.trim() ?? "";
  const max = first(params.max)?.trim() ?? "";
  const sort = first(params.sort)?.trim() ?? "featured";
  const selectedCategory = categories.find(
    (item) => item.toLowerCase() === category || subcategorySlug(item) === subcategorySlug(category),
  );
  const minimum = numericFilter(min);
  const maximum = numericFilter(max);
  const searchTerms = normalizeSearch(query).split(/\s+/).filter(Boolean);

  const filteredProducts = products.filter((product) => {
    const searchableWords = normalizeSearch(
      `${product.name} ${product.description} ${product.category} ${product.subcategory ?? ""}`,
    )
      .split(/[^a-z0-9]+/)
      .filter(Boolean);
    const matchesQuery = searchTerms.every((term) =>
      searchableWords.some((word) => word.startsWith(term)),
    );
    const matchesCategory =
      !category ||
      category === "liquor" ||
      (selectedCategory
        ? product.category === selectedCategory
        : product.category.toLowerCase() === category);
    const matchesSubcategory =
      !subcategory ||
      subcategorySlug(product.subcategory ?? "") === subcategorySlug(subcategory);
    const matchesMinimum = minimum === undefined || product.price >= minimum;
    const matchesMaximum = maximum === undefined || product.price <= maximum;

    return matchesQuery && matchesCategory && matchesSubcategory && matchesMinimum && matchesMaximum;
  });

  if (sort === "price-asc") filteredProducts.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filteredProducts.sort((a, b) => b.price - a.price);
  if (sort === "name") filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "newest") filteredProducts.reverse();

  const categoryLabel = selectedCategory
    ? selectedCategory
    : category === "liquor"
      ? "Liquor"
      : category
        ? category.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase())
        : "All Products";
  const subcategoryLabel = selectedCategory
    ? categorySubcategories[selectedCategory]?.find(
        (item) => subcategorySlug(item) === subcategorySlug(subcategory),
      )
    : undefined;
  const filterPanelProps = { category, selectedCategory, min, max, query, subcategory, sort };

  return (
    <main className="min-h-[60vh] bg-store-bg">
      <div className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-store-purple uppercase">Mart</p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              {subcategoryLabel ?? categoryLabel}
            </h1>
            <p className="mt-2 text-sm text-zinc-500">
              {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
              {query ? ` matching “${query}”` : ""}
            </p>
          </div>
          <div className="hidden md:block">
            <ProductSort value={sort} />
          </div>
        </div>

        <form action="/products" className="relative mt-5 md:hidden">
          {category && <input type="hidden" name="category" value={category} />}
          {subcategory && <input type="hidden" name="subcategory" value={subcategory} />}
          {sort !== "featured" && <input type="hidden" name="sort" value={sort} />}
          <label className="relative block">
            <span className="sr-only">Search products</span>
            <input
              type="search"
              name="q"
              defaultValue={query}
              placeholder="Search wines and more"
              className="h-11 w-full rounded-full border border-zinc-200 bg-white pr-11 pl-4 text-sm outline-none focus:border-store-purple"
            />
            <span className="absolute top-1/2 right-3 -translate-y-1/2 text-zinc-400">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
                <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </span>
          </label>
        </form>

        <div className="mt-4 flex items-center justify-between md:hidden">
          <details className="relative">
            <summary className="inline-flex h-10 cursor-pointer list-none items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 text-xs font-semibold text-zinc-700 [&::-webkit-details-marker]:hidden">
              <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-4 w-4">
                <path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
              Filters
            </summary>
            <div className="absolute top-12 left-0 z-30 max-h-[70vh] w-[min(320px,calc(100vw-32px))] overflow-y-auto rounded-xl border border-zinc-200 bg-white p-4 shadow-xl">
              <FilterPanel {...filterPanelProps} />
            </div>
          </details>
          <ProductSort value={sort} />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-8">
          <aside className="hidden lg:block">
            <FilterPanel {...filterPanelProps} />
          </aside>

          <section aria-label="Products" className="min-w-0">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="col-span-full rounded-xl border border-dashed border-zinc-300 bg-white px-6 py-16 text-center">
                <h2 className="text-xl font-semibold">No products found</h2>
                <p className="mt-2 text-sm text-zinc-500">Try another search or browse the full collection.</p>
                <Link href="/products" className="mt-6 inline-flex rounded-md bg-store-purple px-6 py-3 text-sm font-semibold text-white hover:bg-store-purple-dark">
                  View all products
                </Link>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}

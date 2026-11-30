import Link from "next/link";
import { MartLogo } from "@/components/mart-logo";

const primaryLinks = [
  { label: "Contact Us", href: "/info/contact" },
  { label: "View Cart", href: "/cart" },
  { label: "About Us", href: "/info/about" },
];

const secondaryLinks = [
  { label: "Shipping & Returns", href: "/info/shipping-returns" },
  { label: "Privacy Policy", href: "/info/privacy-policy" },
  { label: "Terms of Service", href: "/info/terms-of-service" },
];

export function StoreFooter() {
  return (
    <footer className="hidden bg-store-purple text-white md:block">
      <div className="border-b border-white/15">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-2 px-5 py-3 text-[11px] font-medium sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <Link href="/info/contact" className="text-white/75 transition-colors hover:text-white">
            Need help choosing? Contact Mart
          </Link>
          <Link href="/products?category=offers" className="inline-flex items-center gap-2 text-white transition-opacity hover:opacity-80">
            Click here for Latest Promotions
            <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
              <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.6fr_0.7fr_0.7fr] lg:gap-16 lg:px-10 lg:py-16">
        <div>
          <Link href="/" className="inline-flex bg-white px-4 py-3" aria-label="Mart home">
            <MartLogo />
          </Link>
          <p className="mt-6 max-w-md text-sm leading-6 text-white/75">
            Discover wines, spirits, beer and everyday favorites for celebrations,
            dinners and moments in between.
          </p>
        </div>

        <div>
          <h2 className="text-base font-semibold">Useful Pages</h2>
          <ul className="mt-5 space-y-3">
            {primaryLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="text-sm text-white/75 transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-base font-semibold">Useful Pages</h2>
          <ul className="mt-5 space-y-3">
            {secondaryLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="text-sm text-white/75 transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-3 border-t border-white/20 py-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Mart. All rights reserved.</p>
          <p>Must be 21 years or older to purchase alcohol.</p>
        </div>
      </div>
    </footer>
  );
}

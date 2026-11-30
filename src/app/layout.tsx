import type { Metadata } from "next";
import { CartProvider } from "@/components/cart-provider";
import { MobileBottomNav } from "@/components/mobile-bottom-nav";
import { ProductPromotionBar } from "@/components/product-promotion-bar";
import { StoreFooter } from "@/components/store-footer";
import { StoreHeader } from "@/components/store-header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mart | Wine, Liquor & Grocery",
  description: "Discover wines, liquor, and grocery favorites at Mart.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-screen bg-store-bg pb-[calc(72px+env(safe-area-inset-bottom))] text-zinc-900 md:pb-0">
        <CartProvider>
          <ProductPromotionBar />
          <StoreHeader />
          {children}
          <StoreFooter />
          <MobileBottomNav />
        </CartProvider>
      </body>
    </html>
  );
}

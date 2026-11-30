import { HeroSlider } from "@/components/hero-slider";
import { ProductCarousel } from "@/components/product-carousel";
import { popularDrinks, trendingProducts } from "@/data/catalog";

export default function Home() {
  return (
    <main className="min-h-screen bg-store-bg">
      <h1 className="sr-only">Mart</h1>
      <HeroSlider />
      <ProductCarousel
        id="trending"
        title="Trending Today"
        products={trendingProducts}
      />
      <ProductCarousel
        id="popular"
        title="Popular Drinks"
        products={popularDrinks}
      />
    </main>
  );
}

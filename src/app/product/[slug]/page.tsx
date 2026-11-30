import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/product-detail";
import { products } from "@/data/catalog";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) return { title: "Product not found | Mart" };

  return {
    title: `${product.name} | Mart`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) notFound();

  const relatedProducts = products
    .filter((item) => item.id !== product.id)
    .sort((first, second) => {
      const firstMatch = first.subcategory === product.subcategory ? 0 : 1;
      const secondMatch = second.subcategory === product.subcategory ? 0 : 1;
      return firstMatch - secondMatch;
    })
    .slice(0, 5);

  return <ProductDetail product={product} relatedProducts={relatedProducts} />;
}

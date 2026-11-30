import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const infoPages: Record<string, { title: string; message: string }> = {
  contact: {
    title: "Contact Us",
    message: "Store contact details have not been added yet.",
  },
  about: {
    title: "About Us",
    message: "The Mart story has not been added yet.",
  },
  "shipping-returns": {
    title: "Shipping & Returns",
    message: "Approved shipping and returns information has not been added yet.",
  },
  "privacy-policy": {
    title: "Privacy Policy",
    message: "The approved privacy policy has not been added yet.",
  },
  "terms-of-service": {
    title: "Terms of Service",
    message: "The approved terms of service have not been added yet.",
  },
};

type InfoPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(infoPages).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: InfoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = infoPages[slug];
  return { title: page ? `${page.title} | Mart` : "Mart" };
}

export default async function InfoPage({ params }: InfoPageProps) {
  const { slug } = await params;
  const page = infoPages[slug];
  if (!page) notFound();

  return (
    <main className="min-h-[50vh] bg-store-bg">
      <div className="mx-auto w-full max-w-4xl px-5 py-16 sm:px-8 lg:py-24">
        <p className="text-xs font-semibold tracking-[0.18em] text-store-purple uppercase">
          Mart
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight">{page.title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-500">
          {page.message}
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-md bg-store-purple px-6 py-3 text-sm font-semibold text-white hover:bg-store-purple-dark"
        >
          Back to store
        </Link>
      </div>
    </main>
  );
}

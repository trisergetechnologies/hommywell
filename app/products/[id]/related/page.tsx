import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import RelatedProductsPage from "@/components/products/RelatedProductsPage";
import { getProductById, products } from "@/data/products";

type RelatedPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ id: String(product.id) }));
}

export async function generateMetadata({
  params,
}: RelatedPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(Number(id));

  if (!product) {
    return { title: "Related Products | Homywell" };
  }

  return {
    title: `Related to ${product.name} | Homywell`,
    description: `Browse products related to ${product.name}.`,
  };
}

export default function Page({ params }: RelatedPageProps) {
  return (
    <Suspense
      fallback={
        <main className="bg-[#FAF8F5] px-4 py-16 text-sm text-[#75685E]">
          Loading related products...
        </main>
      }
    >
      <RelatedContent params={params} />
    </Suspense>
  );
}

async function RelatedContent({ params }: RelatedPageProps) {
  const { id } = await params;
  const product = getProductById(Number(id));

  if (!product) {
    notFound();
  }

  return <RelatedProductsPage product={product} />;
}

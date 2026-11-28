import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import ProductDetail from "@/components/products/ProductDetail";
import type { Product } from "@/data/products";
import { ApiError, fetchProductBySlug, fetchProducts } from "@/lib/api";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const product = await fetchProductBySlug(slug);
    return {
      title: `${product.name} | Hommywell`,
      description:
        product.description ?? `Buy ${product.name} online at Hommywell.`,
    };
  } catch {
    return { title: "Product | Hommywell" };
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense
      fallback={
        <main className="bg-[#FAF8F5] px-4 py-16 text-sm text-[#75685E]">
          Loading product...
        </main>
      }
    >
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: ProductPageProps) {
  const { slug } = await params;

  try {
    const product = await fetchProductBySlug(slug);
    let related: Product[] = [];
    try {
      const categorySlug = product.category.toLowerCase();
      const relatedResult = await fetchProducts({
        category: categorySlug,
        limit: 8,
      });
      related = relatedResult.items
        .filter((item) => item.id !== product.id)
        .slice(0, 4);
    } catch {
      related = [];
    }

    return <ProductDetail product={product} related={related} />;
  } catch (error) {
    if (error instanceof ApiError) notFound();
    notFound();
  }
}

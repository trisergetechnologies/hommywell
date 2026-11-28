import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import RelatedProductsPage from "@/components/products/RelatedProductsPage";
import { ApiError, fetchProductBySlug, fetchProducts } from "@/lib/api";

type RelatedPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: RelatedPageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const product = await fetchProductBySlug(slug);
    return {
      title: `Related to ${product.name} | Hommywell`,
      description: `Browse products related to ${product.name}.`,
    };
  } catch {
    return { title: "Related Products | Hommywell" };
  }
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
  const { slug } = await params;

  try {
    const product = await fetchProductBySlug(slug);
    const relatedResult = await fetchProducts({
      category: product.category.toLowerCase(),
      limit: 24,
    });
    const related = relatedResult.items.filter((item) => item.id !== product.id);
    return <RelatedProductsPage product={product} related={related} />;
  } catch (error) {
    if (error instanceof ApiError) notFound();
    notFound();
  }
}

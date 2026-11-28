import { Suspense } from "react";

import ProductGrid from "@/components/products/ProductGrid";
import type { Product } from "@/data/products";
import { fetchProducts } from "@/lib/api";

export const metadata = {
  title: "All Products | Hommywell",
  description:
    "Explore Hommywell home appliances. Find heaters, geysers, bulbs, fans, and more.",
};

type ProductsPageProps = {
  searchParams: Promise<{ search?: string; q?: string }>;
};

export default function ProductsPage({ searchParams }: ProductsPageProps) {
  return (
    <main className="hw-page">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
          Catalog
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold text-ink">
          All Products
        </h1>
        <Suspense
          fallback={
            <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-[3/4] animate-pulse rounded-2xl bg-line/70"
                />
              ))}
            </div>
          }
        >
          <ProductsCatalog searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}

async function ProductsCatalog({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const q = (params.search || params.q || "").trim();

  let products: Product[] = [];
  try {
    const result = await fetchProducts({
      q: q || undefined,
      limit: 48,
    });
    products = result.items;
  } catch {
    products = [];
  }

  return (
    <>
      {q ? (
        <p className="mt-2 mb-8 text-sm text-muted">
          Results for &ldquo;{q}&rdquo;
        </p>
      ) : (
        <p className="mt-2 mb-8 text-sm text-muted">
          Heaters, geysers, lighting, fans, and more.
        </p>
      )}
      <ProductGrid
        products={products}
        columns={4}
        emptyMessage={
          q ? `No products matched “${q}”.` : "No products available."
        }
      />
    </>
  );
}

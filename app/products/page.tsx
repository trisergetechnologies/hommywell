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

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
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
    <main className="hw-page">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
          Catalog
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold text-ink">
          All Products
        </h1>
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
      </div>
    </main>
  );
}

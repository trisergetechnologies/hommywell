import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import ProductGrid from "@/components/products/ProductGrid";
import type { Product } from "@/data/products";
import { categories } from "@/data/categories";

interface RelatedProductsPageProps {
  product: Product;
  related: Product[];
}

export default function RelatedProductsPage({
  product,
  related,
}: RelatedProductsPageProps) {
  const category = categories.find((item) =>
    item.productCategories.some(
      (name) => name.toLowerCase() === product.category.toLowerCase(),
    ),
  );

  return (
    <main className="bg-surface">
      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
          <Link
            href={`/products/${product.slug}`}
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-ink"
          >
            <ArrowLeft size={16} />
            Back to {product.name}
          </Link>

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
            Related to your pick
          </p>
          <h1 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">
            Related Products
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
            Similar {product.category.toLowerCase()} and home appliances based
            on {product.name}.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {related.length > 0 ? (
          <>
            <p className="mb-6 text-sm text-muted">
              Showing{" "}
              <strong className="text-ink">{related.length}</strong> related
              products
            </p>
            <ProductGrid products={related} columns={4} />
          </>
        ) : (
          <div className="rounded-2xl border border-dashed border-line bg-white px-5 py-20 text-center">
            <h2 className="text-xl font-bold text-ink">
              No related products yet
            </h2>
            <p className="mt-2 text-sm text-muted">
              Browse the full collection instead.
            </p>
            <Link
              href={category ? `/categories/${category.slug}` : "/products"}
              className="mt-5 inline-flex rounded-xl bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-accent"
            >
              {category ? `Shop ${category.name}` : "Browse products"}
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}

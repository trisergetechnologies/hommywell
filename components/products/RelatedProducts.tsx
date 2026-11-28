import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import ProductGrid from "@/components/products/ProductGrid";
import type { Product } from "@/data/products";
import { categories } from "@/data/categories";

interface RelatedProductsProps {
  product: Product;
  related: Product[];
}

export default function RelatedProducts({
  product,
  related,
}: RelatedProductsProps) {
  const category = categories.find(
    (item) =>
      item.productCategories.some(
        (name) => name.toLowerCase() === product.category.toLowerCase(),
      ),
  );

  if (related.length === 0) return null;

  return (
    <section className="border-t border-line bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              You may also like
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-ink sm:text-3xl">
              Related Products
            </h2>
            <p className="mt-2 text-sm text-muted">
              More {product.category.toLowerCase()} picked for you.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href={`/products/${product.slug}/related`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition hover:text-accent"
            >
              View all related
              <ArrowUpRight size={16} />
            </Link>

            {category && (
              <Link
                href={`/categories/${category.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition hover:text-ink"
              >
                Shop {category.name}
                <ArrowUpRight size={16} />
              </Link>
            )}
          </div>
        </div>

        <ProductGrid products={related} columns={4} />
      </div>
    </section>
  );
}

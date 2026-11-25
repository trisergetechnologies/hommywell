import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import ProductGrid from "@/components/products/ProductGrid";
import { products, type Product } from "@/data/products";
import { categories } from "@/data/categories";

interface RelatedProductsProps {
  product: Product;
  limit?: number;
}

export function getRelatedProducts(product: Product, limit = 4) {
  const sameCategory = products.filter(
    (item) => item.category === product.category && item.id !== product.id
  );

  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }

  const extras = products.filter(
    (item) =>
      item.id !== product.id &&
      !sameCategory.some((related) => related.id === item.id)
  );

  return [...sameCategory, ...extras].slice(0, limit);
}

export default function RelatedProducts({
  product,
  limit = 4,
}: RelatedProductsProps) {
  const related = getRelatedProducts(product, limit);
  const category = categories.find(
    (item) =>
      item.productCategories.some(
        (name) => name.toLowerCase() === product.category.toLowerCase()
      )
  );

  if (related.length === 0) return null;

  return (
    <section className="border-t border-[#E9DED2] bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A704D]">
              You may also like
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#3D2B1F] sm:text-3xl">
              Related Products
            </h2>
            <p className="mt-2 text-sm text-[#75685E]">
              More {product.category.toLowerCase()} picked for you.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href={`/products/${product.id}/related`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3D2B1F] transition hover:text-[#9A704D]"
            >
              View all related
              <ArrowUpRight size={16} />
            </Link>

            {category && (
              <Link
                href={`/categories/${category.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9A704D] transition hover:text-[#3D2B1F]"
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

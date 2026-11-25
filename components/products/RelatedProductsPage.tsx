import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import ProductGrid from "@/components/products/ProductGrid";
import { getRelatedProducts } from "@/components/products/RelatedProducts";
import type { Product } from "@/data/products";
import { categories } from "@/data/categories";

interface RelatedProductsPageProps {
  product: Product;
}

export default function RelatedProductsPage({
  product,
}: RelatedProductsPageProps) {
  const related = getRelatedProducts(product, 12);
  const category = categories.find((item) =>
    item.productCategories.some(
      (name) => name.toLowerCase() === product.category.toLowerCase()
    )
  );

  return (
    <main className="bg-[#FAF8F5]">
      <section className="bg-[#F0E8DE]">
        <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
          <Link
            href={`/products/${product.id}`}
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-[#9A704D] hover:text-[#3D2B1F]"
          >
            <ArrowLeft size={16} />
            Back to {product.name}
          </Link>

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A704D]">
            Related to your pick
          </p>
          <h1 className="mt-3 text-3xl font-extrabold text-[#3D2B1F] sm:text-4xl">
            Related Products
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-7 text-[#75685E]">
            Similar {product.category.toLowerCase()} and home appliances based
            on {product.name}.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {related.length > 0 ? (
          <>
            <p className="mb-6 text-sm text-[#75685E]">
              Showing{" "}
              <strong className="text-[#3D2B1F]">{related.length}</strong> related
              products
            </p>
            <ProductGrid products={related} columns={4} />
          </>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#D8C7B7] bg-white px-5 py-20 text-center">
            <h2 className="text-xl font-bold text-[#3D2B1F]">
              No related products yet
            </h2>
            <p className="mt-2 text-sm text-[#75685E]">
              Browse the full collection instead.
            </p>
            <Link
              href={category ? `/categories/${category.slug}` : "/products"}
              className="mt-5 inline-flex rounded-xl bg-[#3D2B1F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#9A704D]"
            >
              {category ? `Shop ${category.name}` : "Browse products"}
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}

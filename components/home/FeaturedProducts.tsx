
import Link from "next/link";

import ProductGrid from "@/components/products/ProductGrid";
import { products } from "@/data/products";

export default function FeaturedProducts() {
  const featuredProducts = products.slice(0, 8);

  return (
    <section className="bg-[#FAF8F5] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#9A704D]">
              Handpicked for you
            </p>

            <h2 className="text-2xl font-bold text-[#3D2B1F] sm:text-3xl">
              Featured Products
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Explore our popular winter appliance collection.
            </p>
          </div>

          <Link
            href="/products"
            className="shrink-0 text-sm font-semibold text-[#3D2B1F] transition hover:text-[#9A704D]"
          >
            View All →
          </Link>
        </div>

        {/* Reusable Product Grid */}
        <ProductGrid
          products={featuredProducts}
          columns={4}
          emptyMessage="No featured products available."
        />

      </div>
    </section>
  );
}

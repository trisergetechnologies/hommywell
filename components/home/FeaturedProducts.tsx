import Link from "next/link";

import type { Product } from "@/data/products";
import { fetchFeaturedProducts } from "@/lib/api";
import ProductCard from "@/components/products/ProductCard";

export default async function FeaturedProducts() {
  let products: Product[] = [];
  try {
    products = (await fetchFeaturedProducts(8)).slice(0, 8);
  } catch {
    products = [];
  }

  if (products.length === 0) return null;

  return (
    <section className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col gap-4 border-b border-ink/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-accent">
              Featured
            </p>
            <h2 className="font-display mt-3 max-w-[14ch] text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.05] tracking-tight text-ink">
              Start with these.
            </h2>
          </div>
          <Link
            href="/products"
            className="text-xs font-bold uppercase tracking-[0.18em] text-ink/45 transition hover:text-accent"
          >
            All products →
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

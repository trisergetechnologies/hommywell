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
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-hw-pulse" />
              Launch week
            </span>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Bestsellers, from day one
            </h2>
          </div>
          <Link
            href="/products"
            className="hidden text-sm font-bold uppercase tracking-[0.14em] text-ink/60 transition hover:text-accent sm:block"
          >
            View all →
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-10 flex justify-center sm:hidden">
          <Link
            href="/products"
            className="hw-btn-secondary w-full max-w-xs"
          >
            View all products
          </Link>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { Heart } from "lucide-react";

import ProductGrid from "@/components/products/ProductGrid";
import { products } from "@/data/products";
import { useStore } from "@/src/context/StoreContext";

export default function WishlistPage() {
  const { wishlist, ready } = useStore();
  const savedProducts = products.filter((product) => wishlist.includes(product.id));

  return (
    <main className="bg-[#FAF8F5]">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A704D]">
          Saved for later
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-[#3D2B1F]">Wishlist</h1>

        {!ready ? (
          <p className="mt-8 text-sm text-[#75685E]">Loading your wishlist...</p>
        ) : savedProducts.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-[#D8C7B7] bg-white px-6 py-16 text-center">
            <Heart className="mx-auto text-[#9A704D]" size={32} />
            <h2 className="mt-4 text-xl font-bold text-[#3D2B1F]">
              Your wishlist is empty
            </h2>
            <p className="mt-2 text-sm text-[#75685E]">
              Save products you want to come back to.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex rounded-xl bg-[#3D2B1F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#9A704D]"
            >
              Browse products
            </Link>
          </div>
        ) : (
          <div className="mt-8">
            <p className="mb-5 text-sm text-[#75685E]">
              <strong className="text-[#3D2B1F]">{savedProducts.length}</strong> saved
              {savedProducts.length === 1 ? " product" : " products"}
            </p>
            <ProductGrid products={savedProducts} columns={4} />
          </div>
        )}
      </section>
    </main>
  );
}

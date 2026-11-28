"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";

import ProductGrid from "@/components/products/ProductGrid";
import type { Product } from "@/data/products";
import { fetchWishlist } from "@/lib/api";
import { useStore } from "@/src/context/StoreContext";

export default function WishlistPage() {
  const { wishlist, ready, user } = useStore();
  const [savedProducts, setSavedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!ready) return;
    let cancelled = false;

    (async () => {
      setLoading(true);
      try {
        if (user) {
          const items = await fetchWishlist();
          if (!cancelled) setSavedProducts(items);
        } else if (wishlist.length === 0) {
          if (!cancelled) setSavedProducts([]);
        } else {
          // Guest wishlist holds ids only — resolve via public product fetches is heavy;
          // prompt sign-in for full wishlist sync.
          if (!cancelled) setSavedProducts([]);
        }
      } catch {
        if (!cancelled) setSavedProducts([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [ready, user, wishlist]);

  return (
    <main className="hw-page">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
          Saved for later
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-ink">Wishlist</h1>

        {!ready || loading ? (
          <p className="mt-8 text-sm text-muted">Loading your wishlist...</p>
        ) : !user ? (
          <div className="mt-8 rounded-2xl border border-dashed border-line bg-white px-6 py-16 text-center">
            <Heart className="mx-auto text-accent" size={32} />
            <h2 className="mt-4 text-xl font-bold text-ink">
              Sign in to sync wishlist
            </h2>
            <p className="mt-2 text-sm text-muted">
              Create an account to save products across devices.
              {wishlist.length > 0
                ? ` You have ${wishlist.length} item(s) saved locally — they merge after login.`
                : ""}
            </p>
            <Link
              href="/account"
              className="mt-6 inline-flex rounded-xl bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent"
            >
              Sign in
            </Link>
          </div>
        ) : savedProducts.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-line bg-white px-6 py-16 text-center">
            <Heart className="mx-auto text-accent" size={32} />
            <h2 className="mt-4 text-xl font-bold text-ink">
              Your wishlist is empty
            </h2>
            <p className="mt-2 text-sm text-muted">
              Save products you want to come back to.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex rounded-xl bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent"
            >
              Browse products
            </Link>
          </div>
        ) : (
          <div className="mt-8">
            <p className="mb-5 text-sm text-muted">
              <strong className="text-ink">{savedProducts.length}</strong>{" "}
              saved
              {savedProducts.length === 1 ? " product" : " products"}
            </p>
            <ProductGrid products={savedProducts} columns={4} />
          </div>
        )}
      </section>
    </main>
  );
}

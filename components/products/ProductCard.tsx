"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Heart, ShoppingCart, Zap } from "lucide-react";

import type { Product } from "@/data/products";
import { useStore } from "@/src/context/StoreContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();
  const { cart, wishlist, addToCart, toggleWishlist } = useStore();
  const [added, setAdded] = useState(false);

  const isWishlisted = wishlist.includes(product.id);
  const isInCart = cart.some((item) => item.product.id === product.id);

  const discount =
    product.oldPrice > product.price
      ? Math.round(
          ((product.oldPrice - product.price) / product.oldPrice) * 100,
        )
      : 0;

  const handleAddToCart = async () => {
    await addToCart(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  };

  const handleBuyNow = async () => {
    await addToCart(product);
    router.push("/checkout");
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-[0_20px_40px_-24px_rgba(18,21,28,0.35)]">
      <div className="relative aspect-square overflow-hidden bg-gradient-to-b from-surface to-white">
        <Link
          href={`/products/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="block h-full w-full"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-contain p-5 transition duration-500 group-hover:scale-105"
          />
        </Link>

        {discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-ink px-2.5 py-1 text-[11px] font-bold tracking-wide text-white">
            {discount}% OFF
          </span>
        )}

        {product.badge && (
          <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-ink shadow-sm">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => void toggleWishlist(product.id)}
          aria-label={
            isWishlisted ? "Remove from wishlist" : "Add to wishlist"
          }
          aria-pressed={isWishlisted}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-ink shadow-sm transition hover:bg-accent hover:text-white"
        >
          <Heart
            size={16}
            fill={isWishlisted ? "currentColor" : "none"}
            className={isWishlisted ? "text-accent" : ""}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
          {product.category}
        </p>

        <Link href={`/products/${product.slug}`} className="mt-1.5">
          <h3 className="font-display line-clamp-2 min-h-10 text-[15px] font-semibold leading-5 text-ink transition hover:text-accent">
            {product.name}
          </h3>
        </Link>

        <div className="mt-2 flex items-center gap-1.5">
          <span className="rounded-md bg-surface px-1.5 py-0.5 text-[11px] font-semibold text-ink">
            ★ {(product.rating || 0).toFixed(1)}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-baseline gap-2">
          <span className="font-display text-xl font-bold tracking-tight text-ink">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          {product.oldPrice > product.price && (
            <span className="text-sm text-muted line-through">
              ₹{product.oldPrice.toLocaleString("en-IN")}
            </span>
          )}
        </div>

        <div className="mt-auto grid grid-cols-1 gap-2 pt-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => void handleAddToCart()}
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-line bg-surface px-3 text-xs font-bold text-ink transition hover:border-ink hover:bg-white active:scale-[0.98]"
          >
            <ShoppingCart size={15} strokeWidth={2} />
            {added ? "Added" : isInCart ? "Add More" : "Add to Cart"}
          </button>

          <button
            type="button"
            onClick={() => void handleBuyNow()}
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-ink px-3 text-xs font-bold text-white transition hover:bg-accent active:scale-[0.98]"
          >
            <Zap size={15} strokeWidth={2} fill="currentColor" />
            Buy Now
          </button>
        </div>
      </div>
    </article>
  );
}

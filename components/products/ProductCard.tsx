"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ShoppingCart, Zap } from "lucide-react";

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
          ((product.oldPrice - product.price) / product.oldPrice) * 100
        )
      : 0;

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  };

  const handleBuyNow = () => {
    addToCart(product);
    router.push("/checkout");
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E9DED2] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#9A704D]/40 hover:shadow-xl hover:shadow-[#3D2B1F]/10">
      <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-b from-[#FAF8F5] to-[#F0E8DE]/60 sm:aspect-square">
        <Link
          href={`/products/${product.id}`}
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
          <span className="absolute left-3 top-3 rounded-full bg-[#3D2B1F] px-2.5 py-1 text-[11px] font-bold tracking-wide text-white">
            {discount}% OFF
          </span>
        )}

        {product.badge && (
          <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#3D2B1F] shadow-sm">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={
            isWishlisted ? "Remove from wishlist" : "Add to wishlist"
          }
          aria-pressed={isWishlisted}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-sm transition hover:bg-[#F0E8DE]"
        >
          <svg
            viewBox="0 0 24 24"
            fill={isWishlisted ? "#9A704D" : "none"}
            stroke="#3D2B1F"
            strokeWidth="1.8"
            className="h-4.5 w-4.5"
            aria-hidden="true"
          >
            <path
              d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A704D]">
          {product.category}
        </p>

        <Link href={`/products/${product.id}`} className="mt-1.5">
          <h3 className="line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-[#3D2B1F] transition hover:text-[#9A704D] sm:text-[15px]">
            {product.name}
          </h3>
        </Link>

        <div className="mt-2 flex items-center gap-1.5">
          <span className="rounded-md bg-[#F0E8DE] px-1.5 py-0.5 text-[11px] font-semibold text-[#3D2B1F]">
            ★ {product.rating.toFixed(1)}
          </span>
          <span className="text-[11px] text-[#8A7768]">Rated</span>
        </div>

        <div className="mt-3 flex flex-wrap items-baseline gap-2">
          <span className="text-xl font-extrabold tracking-tight text-[#3D2B1F]">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          {product.oldPrice > product.price && (
            <span className="text-sm text-[#A8988A] line-through">
              ₹{product.oldPrice.toLocaleString("en-IN")}
            </span>
          )}
        </div>

        <div className="mt-auto grid grid-cols-1 gap-2 pt-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={handleAddToCart}
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-[#3D2B1F]/20 bg-[#FAF8F5] px-3 text-xs font-bold text-[#3D2B1F] transition hover:border-[#3D2B1F] hover:bg-white active:scale-[0.98]"
          >
            <ShoppingCart size={15} strokeWidth={2} />
            {added ? "Added" : isInCart ? "Add More" : "Add to Cart"}
          </button>

          <button
            type="button"
            onClick={handleBuyNow}
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-[#3D2B1F] px-3 text-xs font-bold text-white transition hover:bg-[#9A704D] active:scale-[0.98]"
          >
            <Zap size={15} strokeWidth={2} fill="currentColor" />
            Buy Now
          </button>
        </div>
      </div>
    </article>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, Heart } from "lucide-react";

import ProductGallery from "@/components/products/ProductGallery";
import RelatedProducts from "@/components/products/RelatedProducts";
import type { Product } from "@/data/products";
import { useStore } from "@/src/context/StoreContext";

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps) {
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
    <main className="bg-[#FAF8F5]">
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <Link
          href="/products"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#9A704D] hover:text-[#3D2B1F]"
        >
          <ArrowLeft size={16} />
          Back to products
        </Link>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <ProductGallery product={product} discount={discount} />

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A704D]">
              {product.category}
            </p>

            <h1 className="mt-3 text-3xl font-extrabold text-[#3D2B1F] sm:text-4xl">
              {product.name}
            </h1>

            {product.badge && (
              <span className="mt-4 inline-flex rounded-md bg-[#F0E8DE] px-3 py-1 text-xs font-semibold text-[#3D2B1F]">
                {product.badge}
              </span>
            )}

            <div className="mt-4 flex items-center gap-2">
              <span className="text-lg text-[#9A704D]">★</span>
              <span className="text-sm font-semibold text-[#3D2B1F]">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-sm text-[#75685E]">/ 5 rating</span>
            </div>

            <div className="mt-6 flex flex-wrap items-end gap-3">
              <span className="text-3xl font-extrabold text-[#3D2B1F]">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              {product.oldPrice > product.price && (
                <span className="pb-1 text-lg text-gray-400 line-through">
                  ₹{product.oldPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>

            <p className="mt-6 max-w-xl text-sm leading-7 text-[#75685E]">
              {product.description ??
                `Reliable ${product.category.toLowerCase()} from Homywell for everyday home comfort.`}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleAddToCart}
                className="rounded-xl border border-[#3D2B1F] px-6 py-3.5 text-sm font-semibold text-[#3D2B1F] transition hover:bg-white"
              >
                {added ? "Added!" : isInCart ? "Add Another" : "Add to Cart"}
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                className="rounded-xl bg-[#3D2B1F] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#9A704D]"
              >
                Buy Now
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={
                  isWishlisted ? "Remove from wishlist" : "Add to wishlist"
                }
                aria-pressed={isWishlisted}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E9DED2] bg-white px-5 py-3.5 text-sm font-semibold text-[#3D2B1F] transition hover:border-[#9A704D]"
              >
                <Heart
                  size={18}
                  fill={isWishlisted ? "#9A704D" : "none"}
                  color={isWishlisted ? "#9A704D" : "#3D2B1F"}
                />
                Wishlist
              </button>
            </div>
          </div>
        </div>
      </section>

      <RelatedProducts product={product} limit={4} />
    </main>
  );
}

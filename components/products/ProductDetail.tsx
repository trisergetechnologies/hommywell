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
  related?: Product[];
}

const SPEC_ROWS: Array<{ key: keyof Product; label: string }> = [
  { key: "brand", label: "Brand" },
  { key: "color", label: "Colour" },
  { key: "powerRating", label: "Power rating" },
  { key: "capacity", label: "Capacity" },
  { key: "voltage", label: "Voltage" },
  { key: "material", label: "Material" },
  { key: "energyRating", label: "Energy rating" },
  { key: "warranty", label: "Warranty" },
  { key: "dimensions", label: "Dimensions" },
  { key: "careInstructions", label: "Care" },
  { key: "safetyNotes", label: "Safety" },
];

export default function ProductDetail({
  product,
  related = [],
}: ProductDetailProps) {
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

  const specs = SPEC_ROWS.filter((row) => {
    const value = product[row.key];
    return typeof value === "string" && value.trim().length > 0;
  });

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
    <main className="hw-page">
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <Link
          href="/products"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-ink"
        >
          <ArrowLeft size={16} />
          Back to products
        </Link>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <ProductGallery product={product} discount={discount} />

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              {product.category}
            </p>

            <h1 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">
              {product.name}
            </h1>

            {product.badge && (
              <span className="mt-4 inline-flex rounded-md bg-surface px-3 py-1 text-xs font-semibold text-ink">
                {product.badge}
              </span>
            )}

            <div className="mt-4 flex items-center gap-2">
              <span className="text-lg text-accent">★</span>
              <span className="text-sm font-semibold text-ink">
                {(product.rating || 0).toFixed(1)}
              </span>
              <span className="text-sm text-muted">/ 5 rating</span>
            </div>

            <div className="mt-6 flex flex-wrap items-end gap-3">
              <span className="text-3xl font-extrabold text-ink">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              {product.oldPrice > product.price && (
                <span className="pb-1 text-lg text-gray-400 line-through">
                  ₹{product.oldPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>

            <p className="mt-6 max-w-xl text-sm leading-7 text-muted">
              {product.description ??
                `Reliable ${product.category.toLowerCase()} from Hommywell for everyday home comfort.`}
            </p>

            {specs.length > 0 && (
              <dl className="mt-8 grid gap-3 rounded-2xl border border-line bg-white p-5 sm:grid-cols-2">
                {specs.map((row) => (
                  <div key={row.key}>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-accent">
                      {row.label}
                    </dt>
                    <dd className="mt-1 text-sm text-ink">
                      {String(product[row.key])}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleAddToCart}
                className="rounded-xl border border-ink px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-white"
              >
                {added ? "Added!" : isInCart ? "Add Another" : "Add to Cart"}
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                className="rounded-xl bg-ink px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-accent"
              >
                Buy Now
              </button>

              <button
                type="button"
                onClick={() => void toggleWishlist(product.id)}
                aria-label={
                  isWishlisted ? "Remove from wishlist" : "Add to wishlist"
                }
                aria-pressed={isWishlisted}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-white px-5 py-3.5 text-sm font-semibold text-ink transition hover:border-accent"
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

      <RelatedProducts product={product} related={related} />
    </main>
  );
}

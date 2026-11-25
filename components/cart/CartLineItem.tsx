"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";

import type { CartItem } from "@/src/context/StoreContext";
import { useStore } from "@/src/context/StoreContext";
import { formatPrice } from "@/lib/cart";
import { getProductImages } from "@/data/products";

export default function CartLineItem({ item }: { item: CartItem }) {
  const { updateQuantity, removeFromCart } = useStore();
  const { product, quantity } = item;
  const images = getProductImages(product);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex] ?? product.image;

  return (
    <article className="rounded-2xl border border-[#E9DED2] bg-white p-4">
      <div className="flex gap-4">
        <div className="w-24 shrink-0 sm:w-28">
          <Link
            href={`/products/${product.id}`}
            className="relative block aspect-square overflow-hidden rounded-xl bg-[#FAF8F5]"
          >
            <Image
              src={activeImage}
              alt={product.name}
              fill
              sizes="112px"
              className="object-contain p-2"
            />
          </Link>

          <div className="mt-2 grid grid-cols-3 gap-1">
            {images.map((image, index) => {
              const selected = index === activeIndex;

              return (
                <button
                  key={`${product.id}-thumb-${index}`}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Preview image ${index + 1} of ${product.name}`}
                  aria-pressed={selected}
                  className={`relative aspect-square overflow-hidden rounded-md border bg-[#FAF8F5] ${
                    selected
                      ? "border-[#3D2B1F]"
                      : "border-[#E9DED2] hover:border-[#9A704D]"
                  }`}
                >
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="40px"
                    className="object-contain p-0.5"
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-[#9A704D]">
                {product.category}
              </p>
              <Link href={`/products/${product.id}`}>
                <h2 className="mt-1 text-sm font-semibold text-[#3D2B1F] hover:text-[#9A704D] sm:text-base">
                  {product.name}
                </h2>
              </Link>
            </div>

            <button
              type="button"
              onClick={() => removeFromCart(product.id)}
              aria-label={`Remove ${product.name}`}
              className="rounded-lg p-2 text-[#75685E] transition hover:bg-[#FAF8F5] hover:text-[#3D2B1F]"
            >
              <Trash2 size={16} />
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center rounded-lg border border-[#E9DED2]">
              <button
                type="button"
                onClick={() => updateQuantity(product.id, quantity - 1)}
                aria-label={`Decrease quantity of ${product.name}`}
                className="px-3 py-2 text-[#3D2B1F] hover:bg-[#FAF8F5]"
              >
                <Minus size={14} />
              </button>
              <span className="min-w-8 text-center text-sm font-semibold text-[#3D2B1F]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => updateQuantity(product.id, quantity + 1)}
                aria-label={`Increase quantity of ${product.name}`}
                className="px-3 py-2 text-[#3D2B1F] hover:bg-[#FAF8F5]"
              >
                <Plus size={14} />
              </button>
            </div>

            <p className="text-base font-bold text-[#3D2B1F]">
              {formatPrice(product.price * quantity)}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

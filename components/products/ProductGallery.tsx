"use client";

import Image from "next/image";
import { useState } from "react";

import { getProductImages, type Product } from "@/data/products";

interface ProductGalleryProps {
  product: Product;
  discount?: number;
  size?: "detail" | "compact";
}

export default function ProductGallery({
  product,
  discount = 0,
  size = "detail",
}: ProductGalleryProps) {
  const images = getProductImages(product);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex] ?? product.image;
  const isCompact = size === "compact";

  return (
    <div className={isCompact ? "space-y-2" : "space-y-3"}>
      <div
        className={`relative overflow-hidden rounded-2xl border border-[#E9DED2] bg-white ${
          isCompact ? "aspect-[5/4]" : "aspect-square"
        }`}
      >
        <Image
          src={activeImage}
          alt={`${product.name} view ${activeIndex + 1}`}
          fill
          sizes={
            isCompact
              ? "160px"
              : "(max-width: 1024px) 100vw, 50vw"
          }
          className={`object-contain ${isCompact ? "p-3" : "p-6 sm:p-8"}`}
          priority={!isCompact}
        />

        {!isCompact && discount > 0 && (
          <span className="absolute left-4 top-4 rounded-md bg-[#3D2B1F] px-3 py-1.5 text-sm font-semibold text-white">
            {discount}% OFF
          </span>
        )}
      </div>

      <div className={`grid grid-cols-3 ${isCompact ? "gap-1.5" : "gap-2.5"}`}>
        {images.map((image, index) => {
          const selected = index === activeIndex;

          return (
            <button
              key={`${product.id}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`View image ${index + 1} of ${product.name}`}
              aria-pressed={selected}
              className={`relative overflow-hidden rounded-xl border bg-[#FAF8F5] transition ${
                isCompact ? "aspect-square" : "aspect-square"
              } ${
                selected
                  ? "border-[#3D2B1F] ring-2 ring-[#3D2B1F]/20"
                  : "border-[#E9DED2] hover:border-[#9A704D]"
              }`}
            >
              <Image
                src={image}
                alt=""
                fill
                sizes="120px"
                className="object-contain p-1.5"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

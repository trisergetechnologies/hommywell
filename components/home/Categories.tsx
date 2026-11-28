"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

import { categories as fallbackCategories } from "@/data/categories";
import { fetchPublicCategories, type PublicCategory } from "@/lib/api/admin";

type Tile = {
  name: string;
  slug: string;
  description: string;
  tagline: string;
  image: string;
};

function mergeCategories(apiItems: PublicCategory[]): Tile[] {
  const bySlug = new Map(apiItems.map((c) => [c.slug, c]));
  const order =
    apiItems.length > 0
      ? apiItems.map((c) => c.slug)
      : fallbackCategories.map((c) => c.slug);

  return Array.from(new Set(order)).map((slug) => {
    const api = bySlug.get(slug);
    const fb = fallbackCategories.find((c) => c.slug === slug);
    return {
      name: api?.name || fb?.name || slug,
      slug,
      description: api?.description || fb?.description || "",
      tagline: api?.tagline || fb?.count || "",
      image: api?.image || fb?.image || "",
    };
  });
}

/**
 * Split lookbook — type + framed photo.
 * Product shots stay readable (no full-viewport object-cover crop).
 */
export default function Categories() {
  const [tiles, setTiles] = useState<Tile[]>(() => mergeCategories([]));

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const items = await fetchPublicCategories();
        if (!cancelled) setTiles(mergeCategories(items));
      } catch {
        if (!cancelled) setTiles(mergeCategories([]));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (tiles.length === 0) return null;

  return (
    <section className="bg-ink">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-16 sm:px-8 sm:py-20 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-accent">
            The collection
          </p>
          <h2 className="font-display mt-4 max-w-[10ch] text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-white">
            Four rooms. One home.
          </h2>
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-white/50 lg:pb-2">
          Heat. Water. Light. Air. Pick a chapter to shop.
        </p>
      </div>

      <div className="mx-auto max-w-7xl space-y-4 px-6 pb-20 sm:space-y-5 sm:px-8 sm:pb-28">
        {tiles.map((category, index) => (
          <LookbookChapter
            key={category.slug}
            category={category}
            index={index}
            total={tiles.length}
            reverse={index % 2 === 1}
          />
        ))}
      </div>
    </section>
  );
}

function LookbookChapter({
  category,
  index,
  total,
  reverse,
}: {
  category: Tile;
  index: number;
  total: number;
  reverse: boolean;
}) {
  const n = String(index + 1).padStart(2, "0");
  const of = String(total).padStart(2, "0");

  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group grid overflow-hidden rounded-2xl bg-[#141820] lg:grid-cols-2"
    >
      {/* Photo panel — fixed aspect so product images don't over-crop */}
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden bg-[#0c0e14] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[380px] xl:min-h-[420px] ${
          reverse ? "lg:order-2" : "lg:order-1"
        }`}
      >
        {category.image ? (
          <Image
            src={category.image}
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center transition duration-700 ease-out group-hover:scale-[1.03]"
            priority={index === 0}
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent lg:bg-none" />
      </div>

      {/* Type panel */}
      <div
        className={`relative flex flex-col justify-between gap-8 px-6 py-8 text-white sm:px-10 sm:py-12 ${
          reverse ? "lg:order-1" : "lg:order-2"
        }`}
      >
        <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.28em] text-white/45">
          <span className="text-accent">{n}</span>
          <span className="h-px w-8 bg-white/25" />
          <span>
            {n} / {of}
          </span>
        </div>

        <div>
          {category.tagline ? (
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent">
              {category.tagline}
            </p>
          ) : null}

          <h3 className="font-display mt-3 text-[clamp(2rem,4.5vw,3.75rem)] font-extrabold leading-[0.95] tracking-[-0.03em]">
            {category.name}
          </h3>

          {category.description ? (
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/55 sm:text-[15px]">
              {category.description}
            </p>
          ) : null}

          <span className="mt-8 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-white/90">
            Enter
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/35 transition duration-300 group-hover:border-accent group-hover:bg-accent">
              →
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}

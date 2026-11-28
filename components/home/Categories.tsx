"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Flame, Droplets, Lightbulb, Fan, type LucideIcon } from "lucide-react";

import { categories as fallbackCategories } from "@/data/categories";
import { fetchPublicCategories, type PublicCategory } from "@/lib/api/admin";

const ICONS: Record<string, LucideIcon> = {
  heaters: Flame,
  geysers: Droplets,
  bulbs: Lightbulb,
  fans: Fan,
};

type Tile = {
  name: string;
  slug: string;
  description: string;
  tagline: string;
  image: string;
  icon: LucideIcon;
};

function mergeCategories(apiItems: PublicCategory[]): Tile[] {
  const bySlug = new Map(apiItems.map((c) => [c.slug, c]));
  const order =
    apiItems.length > 0
      ? apiItems.map((c) => c.slug)
      : fallbackCategories.map((c) => c.slug);

  const unique = Array.from(new Set(order));

  return unique.map((slug) => {
    const api = bySlug.get(slug);
    const fb = fallbackCategories.find((c) => c.slug === slug);
    return {
      name: api?.name || fb?.name || slug,
      slug,
      description: api?.description || fb?.description || "",
      tagline: api?.tagline || fb?.count || "",
      image: api?.image || fb?.image || "",
      icon: ICONS[slug] || Flame,
    };
  });
}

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

  const [first, ...rest] = tiles;
  if (!first) return null;

  return (
    <section className="bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">
              Shop by category
            </p>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Everything your home needs
            </h2>
          </div>
          <Link
            href="/products"
            className="hidden text-sm font-bold uppercase tracking-[0.14em] text-ink/60 transition hover:text-accent sm:block"
          >
            View all →
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4 lg:grid-rows-2">
          <CategoryTile category={first} className="col-span-2 row-span-2" big />
          {rest.map((category) => (
            <CategoryTile key={category.slug} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoryTile({
  category,
  big = false,
  className = "",
}: {
  category: Tile;
  big?: boolean;
  className?: string;
}) {
  const Icon = category.icon;

  return (
    <Link
      href={`/categories/${category.slug}`}
      className={`group relative flex ${big ? "aspect-[4/5] lg:aspect-auto" : "aspect-[4/5]"} flex-col justify-end overflow-hidden rounded-2xl bg-ink shadow-[0_1px_0_rgba(18,21,28,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_56px_-24px_rgba(18,21,28,0.5)] ${className}`}
    >
      {category.image ? (
        <Image
          src={category.image}
          alt=""
          fill
          sizes={big ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 640px) 50vw, 25vw"}
          className="object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-70"
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent" />

      <span
        className={`relative z-10 m-4 mb-0 flex items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition group-hover:bg-accent group-hover:animate-hw-pulse ${
          big ? "h-12 w-12" : "h-10 w-10"
        }`}
      >
        <Icon size={big ? 22 : 18} strokeWidth={2} />
      </span>

      <div className="relative z-10 p-4 pt-3">
        <h3
          className={`font-display font-bold text-white ${
            big ? "text-2xl sm:text-4xl" : "text-lg sm:text-xl"
          }`}
        >
          {category.name}
        </h3>
        {category.tagline ? (
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-accent">
            {category.tagline}
          </p>
        ) : null}
        {big && category.description ? (
          <p className="mt-2 hidden max-w-xs text-sm text-white/70 sm:block">
            {category.description}
          </p>
        ) : null}
      </div>
    </Link>
  );
}

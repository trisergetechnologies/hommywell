"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Headphones, RotateCcw, ShieldCheck, Truck, Zap } from "lucide-react";

import { fetchPublicHero, type PublicHeroSlide } from "@/lib/api/admin";

const trust = [
  { icon: Truck, label: "Free delivery" },
  { icon: ShieldCheck, label: "1 year warranty" },
  { icon: RotateCcw, label: "7-day returns" },
  { icon: Headphones, label: "Dedicated support" },
];

const FALLBACK: PublicHeroSlide = {
  id: "fallback",
  eyebrow: "New brand · Launching now",
  title: "Smarter appliances, made for home.",
  subtitle:
    "Hommywell is here — heaters, geysers, bulbs and fans engineered for everyday Indian homes.",
  image:
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2400&q=90",
  cta: "Shop the launch",
  href: "/products",
};

export default function HeroSection() {
  const [slide, setSlide] = useState<PublicHeroSlide>(FALLBACK);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const hero = await fetchPublicHero();
        if (!cancelled && hero) {
          setSlide({
            ...FALLBACK,
            ...hero,
            image: hero.image || FALLBACK.image,
            title: hero.title || FALLBACK.title,
          });
        }
      } catch {
        // keep fallback
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const titleParts = slide.title.split(/,\s*/);
  const titleMain = titleParts[0] || slide.title;
  const titleAccent = titleParts.slice(1).join(", ");

  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <img
        src={slide.image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/95 to-ink/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />

      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 animate-hw-blob rounded-full bg-accent/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-1/3 h-80 w-80 animate-hw-blob rounded-full bg-accent/20 blur-3xl [animation-delay:3s]" />

      {/* Ghost brand marquee — low opacity, continuously moving */}
      <div className="pointer-events-none absolute inset-x-0 top-20 overflow-hidden opacity-[0.08] sm:top-16 md:opacity-[0.1]">
        <div className="flex w-max animate-hw-marquee">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="font-display shrink-0 px-6 text-[14vw] font-extrabold leading-none tracking-tighter whitespace-nowrap text-white"
            >
              HOMMYWELL
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col px-6 pt-24 pb-24 sm:px-8 sm:pt-32 sm:pb-28 lg:pt-40">
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/40 bg-accent/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-accent">
          <span className="relative flex h-2 w-2 animate-hw-pulse rounded-full bg-accent" />
          {slide.eyebrow || FALLBACK.eyebrow}
        </span>

        <h1 className="font-display mt-7 max-w-3xl text-[clamp(2.75rem,8vw,6.25rem)] font-extrabold leading-[0.92] tracking-[-0.03em] text-white">
          {titleAccent ? (
            <>
              {titleMain},{" "}
              <span className="text-accent">{titleAccent}</span>
            </>
          ) : (
            slide.title
          )}
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
          {slide.subtitle}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href={slide.href || "/products"}
            className="group inline-flex h-14 items-center justify-center gap-2 rounded-xl bg-accent px-8 text-sm font-bold uppercase tracking-[0.1em] text-white shadow-[0_18px_40px_-16px_rgba(196,92,38,0.65)] transition hover:bg-accent-deep active:scale-[0.98]"
          >
            <Zap
              size={16}
              className="transition group-hover:rotate-12"
              fill="currentColor"
            />
            {slide.cta || "Shop now"}
          </Link>
          <Link
            href="/categories/heaters"
            className="inline-flex h-14 items-center justify-center rounded-xl border border-white/25 px-8 text-sm font-bold uppercase tracking-[0.1em] text-white transition hover:border-white hover:bg-white/10"
          >
            Explore categories
          </Link>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-6 border-t border-white/15 pt-8 sm:grid-cols-4">
          {trust.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-accent">
                <Icon size={18} strokeWidth={2} />
              </span>
              <span className="text-sm font-semibold text-white/80">{label}</span>
            </div>
          ))}
        </dl>
      </div>

      <svg
        className="relative z-10 block h-10 w-full text-surface sm:h-16"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        fill="currentColor"
      >
        <polygon points="0,80 1440,80 1440,0" />
      </svg>
    </section>
  );
}

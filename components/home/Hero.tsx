"use client";

import Link from "next/link";
import { Headphones, RotateCcw, ShieldCheck, Truck, Zap } from "lucide-react";

const trust = [
  { icon: Truck, label: "Free delivery" },
  { icon: ShieldCheck, label: "1 year warranty" },
  { icon: RotateCcw, label: "7-day returns" },
  { icon: Headphones, label: "Dedicated support" },
];

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      {/* Floating glow blobs — gives the section life */}
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 animate-hw-blob rounded-full bg-accent/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-1/3 h-80 w-80 animate-hw-blob rounded-full bg-accent/20 blur-3xl [animation-delay:3s]" />

      {/* Giant ghost brand type scrolling behind the headline */}
      <div className="pointer-events-none absolute inset-x-0 top-20 overflow-hidden opacity-[0.07] sm:top-16">
        <div className="flex w-max animate-hw-marquee">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="font-display shrink-0 px-6 text-[14vw] font-extrabold leading-none tracking-tighter whitespace-nowrap"
            >
              HOMMYWELL
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col px-6 pt-24 pb-24 sm:px-8 sm:pt-32 sm:pb-28 lg:pt-40">
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/40 bg-accent/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-accent">
          <span className="relative flex h-2 w-2 rounded-full bg-accent animate-hw-pulse" />
          New brand · Launching now
        </span>

        <h1 className="font-display mt-7 max-w-3xl text-[clamp(2.75rem,8vw,6.25rem)] font-extrabold leading-[0.92] tracking-[-0.03em] text-white">
          Smarter appliances,{" "}
          <span className="text-accent">made for home.</span>
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
          Hommywell is here — heaters, geysers, bulbs and fans engineered for
          everyday Indian homes. Premium quality, honest pricing, launch-day
          offers live now.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/products"
            className="group inline-flex h-14 items-center justify-center gap-2 rounded-xl bg-accent px-8 text-sm font-bold uppercase tracking-[0.1em] text-white shadow-[0_18px_40px_-16px_rgba(196,92,38,0.65)] transition hover:bg-accent-deep active:scale-[0.98]"
          >
            <Zap size={16} className="transition group-hover:rotate-12" fill="currentColor" />
            Shop the launch
          </Link>
          <Link
            href="/categories/heaters"
            className="inline-flex h-14 items-center justify-center rounded-xl border border-white/25 px-8 text-sm font-bold uppercase tracking-[0.1em] text-white transition hover:border-white hover:bg-white/10"
          >
            Explore categories
          </Link>
        </div>

        {/* Floating stat chips — low-effort motion that reads as "alive" */}
        <div className="pointer-events-none absolute right-6 top-28 hidden flex-col gap-4 lg:flex xl:right-12">
          <div className="animate-hw-float rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-3 backdrop-blur-sm">
            <p className="font-display text-2xl font-extrabold text-white">4.8★</p>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">
              Early ratings
            </p>
          </div>
          <div className="animate-hw-float-slow ml-10 rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-3 backdrop-blur-sm">
            <p className="font-display text-2xl font-extrabold text-accent">20% OFF</p>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">
              Launch week only
            </p>
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-6 border-t border-white/15 pt-8 sm:grid-cols-4">
          {trust.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-accent">
                <Icon size={18} strokeWidth={2} />
              </span>
              <span className="text-sm font-semibold text-white/80">
                {label}
              </span>
            </div>
          ))}
        </dl>
      </div>

      {/* Diagonal cut into the next section */}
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

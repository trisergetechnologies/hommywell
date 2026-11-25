
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Sparkles,
  Truck,
  ShieldCheck,
  RotateCcw,
  Headphones,
} from "lucide-react";

interface MainSlide {
  id: number;
  tag: string;
  title: string;
  subtitle: string;
  price: string;
  originalPrice: string;
  badge: string;
  link: string;
  image: string;
}

interface PromoCard {
  id: number;
  title: string;
  subtitle: string;
  tag: string;
  price: string;
  link: string;
  image: string;
}

const mainSlides: MainSlide[] = [
  {
    id: 1,
    tag: "Winter Essential",
    title: "Room Heater 2000W",
    subtitle:
      "Fast heat with adjustable thermostat and tip-over protection for cold nights.",
    price: "₹2,499",
    originalPrice: "₹3,499",
    badge: "28% OFF",
    link: "/categories/heaters",
    image:
      "https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 2,
    tag: "Hot Water Ready",
    title: "Storage Water Geyser 15L",
    subtitle:
      "Energy-efficient geyser with rust-proof tank for reliable winter baths.",
    price: "₹7,499",
    originalPrice: "₹8,999",
    badge: "SAVE ₹1,500",
    link: "/categories/geysers",
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 3,
    tag: "Bright & Efficient",
    title: "LED Bulb Pack of 4",
    subtitle:
      "Long-life LED lighting that brightens rooms while cutting power bills.",
    price: "₹499",
    originalPrice: "₹799",
    badge: "BESTSELLER",
    link: "/categories/bulbs",
    image:
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&auto=format&fit=crop&q=80",
  },
];

const sidePromos: PromoCard[] = [
  {
    id: 1,
    tag: "Cooling Essentials",
    title: "Ceiling Fan 1200mm",
    subtitle: "High airflow and rust-resistant finish for everyday comfort.",
    price: "From ₹2,199",
    link: "/categories/fans",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop&q=80",
  },
  {
    id: 2,
    tag: "Instant Heat",
    title: "Halogen Room Heater",
    subtitle: "Quick warm-up for small rooms, bathrooms, and personal use.",
    price: "₹1,799",
    link: "/categories/heaters",
    image:
      "https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?w=600&auto=format&fit=crop&q=80",
  },
];

const HeroSection: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % mainSlides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const slide = mainSlides[currentSlide];

  return (
    <section className="bg-[#FAF8F5] py-5 font-sans sm:py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Main Ecommerce Hero Grid */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">

          {/* Main Product Slider */}
          <div className="relative overflow-hidden rounded-3xl border border-[#E9DED2] bg-[#F0E8DE] shadow-sm lg:col-span-8">

            <div className="relative flex min-h-[460px] flex-col justify-between p-6 transition-all duration-700 sm:min-h-[500px] sm:p-10">

              {/* Decorative Background */}
              <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#9A704D]/10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-white/70 blur-3xl" />

              {/* Top Badges */}
              <div className="relative z-10 flex items-center justify-between gap-3">

                <div className="inline-flex items-center gap-2 rounded-full border border-[#9A704D]/30 bg-white/70 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#9A704D] backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{slide.tag}</span>
                </div>

                <span className="rounded-full bg-[#3D2B1F] px-3 py-1.5 text-xs font-bold text-white shadow-sm">
                  {slide.badge}
                </span>

              </div>

              {/* Product Content */}
              <div className="relative z-10 my-auto grid grid-cols-1 items-center gap-6 py-8 sm:grid-cols-12">

                {/* Product Information */}
                <div className="space-y-4 sm:col-span-7">

                  <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-[#3D2B1F] sm:text-4xl lg:text-5xl">
                    {slide.title}
                  </h2>

                  <p className="max-w-md text-sm leading-relaxed text-[#765E4D] sm:text-base">
                    {slide.subtitle}
                  </p>

                  {/* Pricing */}
                  <div className="flex flex-wrap items-baseline gap-3 pt-1">
                    <span className="text-2xl font-extrabold text-[#3D2B1F] sm:text-3xl">
                      {slide.price}
                    </span>

                    <span className="text-sm font-medium text-[#9A704D] line-through">
                      {slide.originalPrice}
                    </span>
                  </div>

                  {/* Shop Button */}
                  <div className="pt-2">
                    <Link
                      href={slide.link}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#3D2B1F] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#3D2B1F]/20 transition-all duration-300 hover:bg-[#9A704D] active:scale-95"
                    >
                      Shop Now
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>

                </div>

                {/* Product Image */}
                <div className="relative flex items-center justify-center sm:col-span-5">
                  <div className="relative flex h-56 w-full items-center justify-center sm:h-64">

                    <div className="absolute h-48 w-48 rounded-full bg-white/60 blur-2xl sm:h-56 sm:w-56" />

                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="relative z-10 h-full w-full object-contain drop-shadow-[0_20px_25px_rgba(61,43,31,0.20)] transition-all duration-700"
                    />

                  </div>
                </div>

              </div>

              {/* Slider Controls */}
              <div className="relative z-10 flex items-center justify-between border-t border-[#3D2B1F]/10 pt-4">

                {/* Slider Dots */}
                <div className="flex gap-2">
                  {mainSlides.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        currentSlide === idx
                          ? "w-8 bg-[#3D2B1F]"
                          : "w-2 bg-[#9A704D]/30 hover:bg-[#9A704D]"
                      }`}
                    />
                  ))}
                </div>

                {/* Previous / Next */}
                <div className="flex items-center gap-2">

                  <button
                    onClick={() =>
                      setCurrentSlide((prev) =>
                        prev === 0 ? mainSlides.length - 1 : prev - 1
                      )
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#9A704D]/30 bg-white/70 text-[#3D2B1F] transition hover:bg-[#3D2B1F] hover:text-white"
                    aria-label="Previous slide"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <button
                    onClick={() =>
                      setCurrentSlide((prev) => (prev + 1) % mainSlides.length)
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#9A704D]/30 bg-white/70 text-[#3D2B1F] transition hover:bg-[#3D2B1F] hover:text-white"
                    aria-label="Next slide"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>

                </div>
              </div>

            </div>
          </div>

          {/* Right Side Promotional Cards */}
          <div className="flex flex-col gap-4 lg:col-span-4">

            {sidePromos.map((promo) => (
              <Link
                key={promo.id}
                href={promo.link}
                className="group relative flex flex-1 flex-col justify-between overflow-hidden rounded-3xl border border-[#E9DED2] bg-[#F0E8DE] p-6 shadow-sm transition duration-300 hover:border-[#9A704D]/50 hover:shadow-md"
              >

                {/* Promo Header */}
                <div className="flex items-center justify-between gap-2">

                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#9A704D]">
                    {promo.tag}
                  </span>

                  <span className="rounded-full bg-white/80 px-2.5 py-1 text-xs font-bold text-[#3D2B1F]">
                    {promo.price}
                  </span>

                </div>

                {/* Promo Product */}
                <div className="my-4 flex items-center justify-between gap-4">

                  <div className="min-w-0 space-y-2">

                    <h3 className="text-lg font-bold leading-snug text-[#3D2B1F] transition group-hover:text-[#9A704D]">
                      {promo.title}
                    </h3>

                    <p className="line-clamp-2 text-xs leading-relaxed text-[#765E4D]">
                      {promo.subtitle}
                    </p>

                  </div>

                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-white/70 p-1">
                    <img
                      src={promo.image}
                      alt={promo.title}
                      className="h-full w-full rounded-lg object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                </div>

                {/* Explore Link */}
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3D2B1F] transition-transform group-hover:translate-x-1">
                  <span>Explore Offer</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>

              </Link>
            ))}

          </div>

        </div>

        {/* Customer Trust Section */}
        <div className="mt-4 grid grid-cols-2 gap-4 rounded-2xl border border-[#E9DED2] bg-white p-4 shadow-sm sm:grid-cols-4 sm:p-5">

          {/* Delivery */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F5] text-[#9A704D]">
              <Truck className="h-5 w-5" />
            </div>

            <div>
              <p className="text-xs font-bold text-[#3D2B1F]">
                Free Express Delivery
              </p>
              <p className="text-[11px] text-[#8A7768]">
                Orders above ₹999
              </p>
            </div>
          </div>

          {/* Genuine Products */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F5] text-[#9A704D]">
              <ShieldCheck className="h-5 w-5" />
            </div>

            <div>
              <p className="text-xs font-bold text-[#3D2B1F]">
                100% Genuine Brand
              </p>
              <p className="text-[11px] text-[#8A7768]">
                Official manufacturer warranty
              </p>
            </div>
          </div>

          {/* Replacement */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F5] text-[#9A704D]">
              <RotateCcw className="h-5 w-5" />
            </div>

            <div>
              <p className="text-xs font-bold text-[#3D2B1F]">
                7-Day Replacement
              </p>
              <p className="text-[11px] text-[#8A7768]">
                Doorstep pickup & swap
              </p>
            </div>
          </div>

          {/* Support */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F5] text-[#9A704D]">
              <Headphones className="h-5 w-5" />
            </div>

            <div>
              <p className="text-xs font-bold text-[#3D2B1F]">
                24/7 Tech Support
              </p>
              <p className="text-[11px] text-[#8A7768]">
                Talk to certified specialists
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default HeroSection;

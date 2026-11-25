
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/data/categories";

export default function Categories() {
  return (
    <section className="bg-white py-14 font-sans sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="mb-10 flex flex-col items-center text-center sm:mb-12">
          <span className="mb-3 inline-flex items-center rounded-full bg-[#F0E8DE] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#9A704D]">
            Explore Homywell
          </span>

          <h2 className="text-3xl font-extrabold tracking-tight text-[#3D2B1F] sm:text-4xl">
            Shop By Category
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-6 text-[#8A7768] sm:text-base">
            Find the right appliances for your home.
            Explore heaters, geysers, bulbs, fans, and more.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.slug}
                href={`/categories/${category.slug}`}
                className="group overflow-hidden rounded-2xl border border-[#E9DED2] bg-[#FAF8F5] transition-all duration-300 hover:-translate-y-1 hover:border-[#9A704D]/50 hover:shadow-xl hover:shadow-[#3D2B1F]/10"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F0E8DE]">
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#3D2B1F]/35 to-transparent opacity-60" />

                  <div className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl border border-white/50 bg-white/90 text-[#3D2B1F] shadow-sm">
                    <Icon size={18} strokeWidth={1.8} />
                  </div>

                  <div className="absolute bottom-3 right-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-white text-[#3D2B1F] opacity-0 shadow-md transition-all group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight size={18} />
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-[#9A704D] sm:text-xs">
                    {category.count}
                  </p>

                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-[#3D2B1F] transition-colors group-hover:text-[#9A704D] sm:text-lg">
                      {category.name}
                    </h3>

                    <ArrowUpRight
                      size={17}
                      className="shrink-0 text-[#9A704D] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-[#8A7768] sm:text-sm">
                    {category.description}
                  </p>

                  <div className="mt-4 h-px w-full bg-[#E9DED2]" />

                  <p className="mt-3 text-xs font-bold text-[#3D2B1F] group-hover:text-[#9A704D]">
                    Explore Collection →
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-xl bg-[#3D2B1F] px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#9A704D] active:scale-95"
          >
            View All Products
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}

import { Suspense } from "react";

import LaunchBar from "./LaunchBar";
import Hero from "./Hero";
import SocialProof from "./SocialProof";
import Categories from "./Categories";
import FeaturedProducts from "./FeaturedProducts";
import WhyHommywell from "./WhyHommywell";
import LaunchCTA from "./LaunchCTA";

function FeaturedFallback() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="h-8 w-48 animate-pulse rounded bg-line" />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="aspect-[3/4] animate-pulse rounded-2xl bg-line/70"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <main>
      <LaunchBar />
      <Hero />
      <SocialProof />
      <Categories />
      <Suspense fallback={<FeaturedFallback />}>
        <FeaturedProducts />
      </Suspense>
      <WhyHommywell />
      <LaunchCTA />
    </main>
  );
}

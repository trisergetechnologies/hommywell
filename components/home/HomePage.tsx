import LaunchBar from "./LaunchBar";
import Hero from "./Hero";
import SocialProof from "./SocialProof";
import Categories from "./Categories";
import FeaturedProducts from "./FeaturedProducts";
import WhyHommywell from "./WhyHommywell";
import LaunchCTA from "./LaunchCTA";

export default function HomePage() {
  return (
    <main>
      <LaunchBar />
      <Hero />
      <SocialProof />
      <Categories />
      <FeaturedProducts />
      <WhyHommywell />
      <LaunchCTA />
    </main>
  );
}

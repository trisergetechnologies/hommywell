
import ProductGrid from "@/components/products/ProductGrid";
import { products } from "@/data/products";

export const metadata = {
  title: "All Products | Homywell",
  description:
    "Explore Homywell winter appliances. Find heaters, geysers, bulbs, fans, and more.",
};

export default function ProductsPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold text-[#3D2B1F]">All Products</h1>
      <ProductGrid products={products} columns={4} />
    </main>
  );
}

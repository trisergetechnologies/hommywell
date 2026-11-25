import type { Product } from "@/data/products";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  columns?: 2 | 3 | 4;
  emptyMessage?: string;
  className?: string;
}

const columnClasses = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
};

export default function ProductGrid({
  products,
  columns = 4,
  emptyMessage = "No products found.",
  className = "",
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#D8C7B7] bg-white px-4 py-16 text-center">
        <p className="text-lg font-semibold text-[#3D2B1F]">{emptyMessage}</p>
        <p className="mt-2 text-sm text-[#75685E]">
          Try changing your search or filters.
        </p>
      </div>
    );
  }

  return (
    <div
      className={`grid ${columnClasses[columns]} gap-4 sm:gap-5 ${className}`}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

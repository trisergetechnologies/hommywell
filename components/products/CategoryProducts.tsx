
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, SlidersHorizontal } from "lucide-react";

import ProductFilters from "@/components/products/ProductFilters";
import ProductGrid from "@/components/products/ProductGrid";
import { products } from "@/data/products";
import { useProductFilters } from "@/src/hooks/useProductFilters";

interface CategoryProductsProps {
  category: {
    name: string;
    slug: string;
    description: string;
    productCategories: string[];
  };
}

export default function CategoryProducts({
  category,
}: CategoryProductsProps) {
  const [mobileFilters, setMobileFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");

  const baseProducts = useMemo(
    () =>
      products.filter((product) =>
        category.productCategories.some(
          (item) =>
            item.toLowerCase() === product.category.toLowerCase()
        )
      ),
    [category.productCategories]
  );

  const categoryOptions = useMemo(
    () => [...new Set(baseProducts.map((product) => product.category))],
    [baseProducts]
  );

  const filter = useProductFilters({
    products: baseProducts,
  });

  const visibleProducts = filter.filteredProducts.filter(
    (product) =>
      !selectedCategory || product.category === selectedCategory
  );

  const activeFilterCount =
    filter.activeFilterCount + (selectedCategory ? 1 : 0);

  const clearAllFilters = () => {
    filter.clearFilters();
    setSelectedCategory("");
  };

  return (
    <main className="bg-[#FAF8F5] font-sans">

      {/* Category Banner */}
      <section className="bg-[#F0E8DE]">
        <div className="mx-auto max-w-[1600px] px-4 py-9 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-[#9A704D] hover:text-[#3D2B1F]"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A704D]">
            Explore Homywell Collection
          </p>

          <h1 className="mt-3 text-3xl font-extrabold text-[#3D2B1F] sm:text-4xl">
            {category.name}
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-7 text-[#75685E]">
            {category.description}
          </p>
        </div>
      </section>

      {/* Products and Sidebar */}
      <section className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8">

        {/* Mobile Filter Button */}
        <button
          type="button"
          onClick={() => setMobileFilters(!mobileFilters)}
          className="mb-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#E9DED2] bg-white py-3 text-sm font-semibold text-[#3D2B1F] lg:hidden"
        >
          <SlidersHorizontal size={17} />
          Filters
          {activeFilterCount > 0 && (
            <span className="rounded-full bg-[#3D2B1F] px-2 py-0.5 text-xs text-white">
              {activeFilterCount}
            </span>
          )}
        </button>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[250px_minmax(0,1fr)] xl:grid-cols-[270px_minmax(0,1fr)]">

          {/* Left Sidebar */}
          <ProductFilters
            minPrice={filter.minPrice}
            setMinPrice={filter.setMinPrice}
            maxPrice={filter.maxPrice}
            setMaxPrice={filter.setMaxPrice}
            minRating={filter.minRating}
            setMinRating={filter.setMinRating}
            discountOnly={filter.discountOnly}
            setDiscountOnly={filter.setDiscountOnly}
            clearFilters={clearAllFilters}
            activeFilterCount={activeFilterCount}
            mobileFilters={mobileFilters}
            setMobileFilters={setMobileFilters}
            categoryOptions={categoryOptions}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />

          {/* Right Product Section */}
          <div className="min-w-0">

            {/* Search and Sort */}
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <input
                type="search"
                value={filter.search}
                onChange={(e) => filter.setSearch(e.target.value)}
                placeholder="Search products..."
                className="h-12 w-full rounded-xl border border-[#E9DED2] bg-white px-4 text-sm text-[#3D2B1F] outline-none focus:border-[#9A704D] sm:max-w-sm"
              />

              <select
                value={filter.sort}
                onChange={(e) =>
                  filter.setSort(e.target.value as typeof filter.sort)
                }
                className="h-12 w-full rounded-xl border border-[#E9DED2] bg-white px-4 text-sm text-[#3D2B1F] outline-none focus:border-[#9A704D] sm:w-56"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="name-desc">Name: Z to A</option>
              </select>
            </div>

            {/* Result Count */}
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm text-[#75685E]">
                Showing{" "}
                <strong className="text-[#3D2B1F]">
                  {visibleProducts.length}
                </strong>{" "}
                of {baseProducts.length} products
              </p>

              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs font-semibold text-[#9A704D] hover:text-[#3D2B1F]"
              >
                Clear All
              </button>
            </div>

            {visibleProducts.length > 0 ? (
              <ProductGrid products={visibleProducts} columns={4} />
            ) : (
              <div className="rounded-2xl border border-dashed border-[#D8C7B7] bg-white px-5 py-20 text-center">
                <h3 className="text-xl font-bold text-[#3D2B1F]">
                  No Products Found
                </h3>

                <p className="mt-2 text-sm text-[#75685E]">
                  Try changing your search or filters.
                </p>

                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-5 rounded-xl bg-[#3D2B1F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#9A704D]"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

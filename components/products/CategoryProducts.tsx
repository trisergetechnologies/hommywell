"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, SlidersHorizontal } from "lucide-react";

import ProductFilters from "@/components/products/ProductFilters";
import ProductGrid from "@/components/products/ProductGrid";
import type { Product } from "@/data/products";
import { fetchProducts } from "@/lib/api";
import { useProductFilters } from "@/src/hooks/useProductFilters";

interface CategoryProductsProps {
  category: {
    name: string;
    slug: string;
    description: string;
    productCategories: string[];
  };
}

export default function CategoryProducts({ category }: CategoryProductsProps) {
  const [mobileFilters, setMobileFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [baseProducts, setBaseProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    (async () => {
      try {
        const result = await fetchProducts({
          category: category.slug,
          limit: 48,
        });
        if (!cancelled) setBaseProducts(result.items);
      } catch {
        if (!cancelled) setBaseProducts([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [category.slug]);

  const categoryOptions = useMemo(
    () => [...new Set(baseProducts.map((product) => product.category))],
    [baseProducts],
  );

  const filter = useProductFilters({
    products: baseProducts,
  });

  const visibleProducts = filter.filteredProducts.filter(
    (product) => !selectedCategory || product.category === selectedCategory,
  );

  const activeFilterCount =
    filter.activeFilterCount + (selectedCategory ? 1 : 0);

  const clearAllFilters = () => {
    filter.clearFilters();
    setSelectedCategory("");
  };

  return (
    <main className="hw-page font-sans">
      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-[1600px] px-4 py-9 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-ink"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
            Explore Hommywell Collection
          </p>

          <h1 className="mt-3 text-3xl font-extrabold text-ink sm:text-4xl">
            {category.name}
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
            {category.description}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => setMobileFilters(!mobileFilters)}
          className="mb-5 flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-white py-3 text-sm font-semibold text-ink lg:hidden"
        >
          <SlidersHorizontal size={17} />
          Filters
          {activeFilterCount > 0 && (
            <span className="rounded-full bg-ink px-2 py-0.5 text-xs text-white">
              {activeFilterCount}
            </span>
          )}
        </button>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[250px_minmax(0,1fr)] xl:grid-cols-[270px_minmax(0,1fr)]">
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

          <div className="min-w-0">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <input
                type="search"
                value={filter.search}
                onChange={(e) => filter.setSearch(e.target.value)}
                placeholder="Search products..."
                className="hw-field sm:max-w-sm"
              />

              <select
                value={filter.sort}
                onChange={(e) =>
                  filter.setSort(e.target.value as typeof filter.sort)
                }
                className="hw-field sm:w-56"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="name-desc">Name: Z to A</option>
              </select>
            </div>

            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm text-muted">
                {loading ? (
                  "Loading products..."
                ) : (
                  <>
                    Showing{" "}
                    <strong className="text-ink">
                      {visibleProducts.length}
                    </strong>{" "}
                    of {baseProducts.length} products
                  </>
                )}
              </p>

              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs font-semibold text-accent hover:text-ink"
              >
                Clear All
              </button>
            </div>

            {!loading && visibleProducts.length > 0 ? (
              <ProductGrid products={visibleProducts} columns={4} />
            ) : (
              <div className="rounded-2xl border border-dashed border-line bg-white px-5 py-20 text-center">
                <h3 className="text-xl font-bold text-ink">
                  {loading ? "Loading..." : "No Products Found"}
                </h3>

                {!loading && (
                  <>
                    <p className="mt-2 text-sm text-muted">
                      Try changing your search or filters.
                    </p>

                    <button
                      type="button"
                      onClick={clearAllFilters}
                      className="mt-5 rounded-xl bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-accent"
                    >
                      Clear All Filters
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

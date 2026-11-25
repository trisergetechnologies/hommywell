
"use client";

import { RotateCcw } from "lucide-react";

interface ProductFiltersProps {
  minPrice: string;
  setMinPrice: (value: string) => void;
  maxPrice: string;
  setMaxPrice: (value: string) => void;
  minRating: number;
  setMinRating: (value: number) => void;
  discountOnly: boolean;
  setDiscountOnly: (value: boolean) => void;
  clearFilters: () => void;
  activeFilterCount: number;
  mobileFilters: boolean;
  setMobileFilters: (value: boolean) => void;
  categoryOptions: string[];
  selectedCategory: string;
  setSelectedCategory: (value: string) => void;
}

export default function ProductFilters({
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  minRating,
  setMinRating,
  discountOnly,
  setDiscountOnly,
  clearFilters,
  activeFilterCount,
  mobileFilters,
  setMobileFilters,
  categoryOptions,
  selectedCategory,
  setSelectedCategory,
}: ProductFiltersProps) {
  const invalidPriceRange =
    minPrice !== "" &&
    maxPrice !== "" &&
    Number(minPrice) > Number(maxPrice);

  return (
    <aside
      className={`
        ${mobileFilters ? "block" : "hidden"}
        h-fit rounded-2xl border border-[#E9DED2]
        bg-white p-5
        lg:sticky lg:top-24 lg:block
      `}
    >
      {/* Sidebar Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-[#3D2B1F]">
            Filter Products
          </h3>

          <p className="mt-1 text-xs text-[#75685E]">
            Refine your product search
          </p>
        </div>

        <button
          type="button"
          onClick={clearFilters}
          className="flex items-center gap-1 text-xs font-semibold text-[#9A704D] hover:text-[#3D2B1F]"
        >
          <RotateCcw size={13} />
          Reset
        </button>
      </div>

      {/* Product Category */}
      {categoryOptions.length > 0 && (
        <div className="border-b border-[#E9DED2] pb-6">
          <h4 className="mb-4 text-sm font-semibold text-[#3D2B1F]">
            Product Category
          </h4>

          <div className="space-y-3">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-[#75685E]">
              <input
                type="radio"
                name="product-category"
                checked={selectedCategory === ""}
                onChange={() => setSelectedCategory("")}
                className="accent-[#3D2B1F]"
              />
              All Categories
            </label>

            {categoryOptions.map((category) => (
              <label
                key={category}
                className="flex cursor-pointer items-center gap-2 text-sm text-[#75685E]"
              >
                <input
                  type="radio"
                  name="product-category"
                  checked={selectedCategory === category}
                  onChange={() => setSelectedCategory(category)}
                  className="accent-[#3D2B1F]"
                />

                {category}
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Price Range */}
      <div className="border-b border-[#E9DED2] py-6">
        <h4 className="mb-4 text-sm font-semibold text-[#3D2B1F]">
          Price Range (₹)
        </h4>

        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            min="0"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            placeholder="Min Price"
            className="min-w-0 w-full rounded-lg border border-[#E9DED2] px-3 py-2.5 text-sm outline-none focus:border-[#9A704D]"
          />

          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="Max Price"
            className="min-w-0 w-full rounded-lg border border-[#E9DED2] px-3 py-2.5 text-sm outline-none focus:border-[#9A704D]"
          />
        </div>

        {invalidPriceRange && (
          <p className="mt-2 text-xs text-red-600">
            Minimum price cannot exceed maximum price.
          </p>
        )}
      </div>

      {/* Customer Rating */}
      <div className="border-b border-[#E9DED2] py-6">
        <h4 className="mb-4 text-sm font-semibold text-[#3D2B1F]">
          Customer Rating
        </h4>

        <div className="space-y-3">
          {[4, 3, 2, 1, 0].map((rating) => (
            <label
              key={rating}
              className="flex cursor-pointer items-center gap-2 text-sm text-[#75685E]"
            >
              <input
                type="radio"
                name="customer-rating"
                checked={minRating === rating}
                onChange={() => setMinRating(rating)}
                className="accent-[#3D2B1F]"
              />

              {rating === 0 ? "All Ratings" : `${rating}+ Stars`}
            </label>
          ))}
        </div>
      </div>

      {/* Discount Filter */}
      <div className="py-6">
        <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-[#3D2B1F]">
          <input
            type="checkbox"
            checked={discountOnly}
            onChange={(e) => setDiscountOnly(e.target.checked)}
            className="h-4 w-4 accent-[#3D2B1F]"
          />

          Discounted Products Only
        </label>
      </div>

      {/* Mobile Apply Button */}
      <button
        type="button"
        onClick={() => setMobileFilters(false)}
        className="w-full rounded-xl bg-[#3D2B1F] py-3 text-sm font-semibold text-white transition hover:bg-[#9A704D] lg:hidden"
      >
        Apply Filters
        {activeFilterCount > 0 && ` (${activeFilterCount})`}
      </button>
    </aside>
  );
}

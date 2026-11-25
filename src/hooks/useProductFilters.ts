
import { useMemo, useState } from "react";
import type { Product } from "@/data/products";

export type SortOption =
  | "featured"
  | "price-low"
  | "price-high"
  | "rating"
  | "name-asc"
  | "name-desc";

interface UseProductFiltersProps {
  products: Product[];
}

export function useProductFilters({
  products,
}: UseProductFiltersProps) {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("featured");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [discountOnly, setDiscountOnly] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search
    if (search.trim()) {
      const query = search.trim().toLowerCase();

      result = result.filter((product) =>
        product.name.toLowerCase().includes(query)
      );
    }

    // Minimum price
    if (minPrice !== "") {
      const min = Number(minPrice);

      if (Number.isFinite(min) && min >= 0) {
        result = result.filter(
          (product) => product.price >= min
        );
      }
    }

    // Maximum price
    if (maxPrice !== "") {
      const max = Number(maxPrice);

      if (Number.isFinite(max) && max >= 0) {
        result = result.filter(
          (product) => product.price <= max
        );
      }
    }

    // Rating
    if (minRating > 0) {
      result = result.filter(
        (product) => product.rating >= minRating
      );
    }

    // Discount
    if (discountOnly) {
      result = result.filter(
        (product) => product.oldPrice > product.price
      );
    }

    // Sorting
    switch (sort) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;

      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;

      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;

      case "name-asc":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;

      case "name-desc":
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;
    }

    return result;
  }, [
    products,
    search,
    minPrice,
    maxPrice,
    minRating,
    discountOnly,
    sort,
  ]);

  const clearFilters = () => {
    setSearch("");
    setSort("featured");
    setMinPrice("");
    setMaxPrice("");
    setMinRating(0);
    setDiscountOnly(false);
  };

  const activeFilterCount = [
    search.trim() !== "",
    minPrice !== "",
    maxPrice !== "",
    minRating > 0,
    discountOnly,
  ].filter(Boolean).length;

  return {
    search,
    setSearch,
    sort,
    setSort,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    minRating,
    setMinRating,
    discountOnly,
    setDiscountOnly,
    filteredProducts,
    clearFilters,
    activeFilterCount,
  };
}

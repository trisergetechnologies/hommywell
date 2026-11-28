import { apiRequest } from "./client";
import { mapApiProduct } from "./mappers";
import type { ApiPagination, ApiProductDetail, ApiProductListItem } from "./types";

export type ProductListParams = {
  category?: string;
  featured?: boolean;
  q?: string;
  inStock?: boolean;
  minPrice?: number;
  maxPrice?: number;
  sort?: "price_asc" | "price_desc";
  page?: number;
  limit?: number;
};

export async function fetchProducts(params: ProductListParams = {}) {
  const data = await apiRequest<{
    items: ApiProductListItem[];
    pagination: ApiPagination;
  }>("/public/products", {
    query: {
      category: params.category,
      featured: params.featured ? "true" : undefined,
      q: params.q,
      inStock: params.inStock ? "true" : undefined,
      minPrice: params.minPrice,
      maxPrice: params.maxPrice,
      sort: params.sort,
      page: params.page ?? 1,
      limit: params.limit ?? 24,
    },
    next: { revalidate: 30 },
  });

  return {
    items: (data.items || []).map(mapApiProduct),
    pagination: data.pagination,
  };
}

export async function fetchProductBySlug(slug: string) {
  const data = await apiRequest<ApiProductDetail>(
    `/public/products/single/${encodeURIComponent(slug)}`,
    { next: { revalidate: 30 } },
  );
  return mapApiProduct(data);
}

export async function fetchFeaturedProducts(limit = 8) {
  const { items } = await fetchProducts({ featured: true, limit });
  return items;
}

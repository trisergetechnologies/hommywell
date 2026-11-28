import { apiRequest } from "./client";
import { mapApiProduct } from "./mappers";
import type { ApiProductListItem } from "./types";
import type { Product } from "@/data/products";

export async function fetchWishlist(): Promise<Product[]> {
  const data = await apiRequest<ApiProductListItem[]>("/user/wishlist");
  return (data || []).map(mapApiProduct);
}

export async function addToWishlist(productId: string) {
  return apiRequest<unknown>("/user/wishlist/add", {
    method: "POST",
    body: { productId },
  });
}

export async function removeFromWishlist(productId: string) {
  return apiRequest<unknown>(
    `/user/wishlist/remove/${encodeURIComponent(productId)}`,
    { method: "DELETE" },
  );
}

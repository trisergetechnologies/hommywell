import { apiRequest } from "./client";
import { mapApiCart } from "./mappers";
import type { ApiCart } from "./types";

export async function fetchCart() {
  const data = await apiRequest<ApiCart>("/customer/cart");
  return {
    items: mapApiCart(data),
    totals: {
      itemsTotal: data.itemsTotal ?? 0,
      taxAmount: data.taxAmount ?? 0,
      deliveryCharge: data.deliveryCharge ?? 0,
      grandTotal: data.grandTotal ?? 0,
    },
  };
}

export async function addToServerCart(input: {
  productId: string;
  quantity?: number;
  setQuantity?: boolean;
  variantPublicId?: string;
}) {
  const data = await apiRequest<ApiCart>("/customer/cart", {
    method: "POST",
    body: input,
  });
  return mapApiCart(data);
}

export async function removeFromServerCart(productId: string, variantPublicId?: string) {
  const query = variantPublicId ? `?variantPublicId=${encodeURIComponent(variantPublicId)}` : "";
  const data = await apiRequest<ApiCart>(`/customer/cart/${encodeURIComponent(productId)}${query}`, {
    method: "DELETE",
  });
  return mapApiCart(data);
}

export async function clearServerCart() {
  await apiRequest<ApiCart | null>("/customer/cart", { method: "DELETE" });
  return [] as ReturnType<typeof mapApiCart>;
}

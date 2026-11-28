import { apiRequest } from "./client";
import type { ApiOrder, ApiPagination } from "./types";

export async function createCodOrder(addressSlug: string) {
  return apiRequest<{ order: ApiOrder; payment: null }>("/customer/order", {
    method: "POST",
    body: {
      addressSlug,
      paymentMethod: "cod",
    },
  });
}

export async function fetchMyOrders(page = 1, limit = 20) {
  const data = await apiRequest<{ items: ApiOrder[]; pagination: ApiPagination }>(
    "/customer/order",
    { query: { page, limit } },
  );
  return data;
}

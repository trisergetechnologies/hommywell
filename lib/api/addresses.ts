import { apiRequest } from "./client";
import type { ApiAddress, ApiPagination } from "./types";

export async function fetchAddresses() {
  const data = await apiRequest<{ items: ApiAddress[]; pagination: ApiPagination }>(
    "/customer/address",
    { query: { limit: 50 } },
  );
  return data.items || [];
}

export async function addAddress(input: {
  slug: string;
  fullName: string;
  phone: string;
  street: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
  isDefault?: boolean;
}) {
  return apiRequest<ApiAddress[]>("/customer/address", {
    method: "POST",
    body: {
      country: "India",
      isDefault: true,
      ...input,
    },
  });
}

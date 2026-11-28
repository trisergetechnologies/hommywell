import { apiRequest } from "./client";
import type { ApiCategory } from "./types";

export async function fetchCategories() {
  const data = await apiRequest<{ items: ApiCategory[] }>("/public/categories", {
    next: { revalidate: 60 },
  });
  return data.items || [];
}

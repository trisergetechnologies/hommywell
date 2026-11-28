import { apiRequest } from "./client";
import type { ApiAuthUser, ApiCategory, ApiPagination, ApiProductDetail } from "./types";

export type AdminHero = {
  image: string;
  imageFileId: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  cta: string;
  href: string;
};

export type AdminCategory = ApiCategory & {
  _id: string;
  description?: string;
  tagline?: string;
  image?: string;
  imageFileId?: string;
  isActive?: boolean;
};

export async function adminLogin(input: { email: string; password: string }) {
  return apiRequest<{ user: ApiAuthUser }>("/auth/login", {
    method: "POST",
    body: { ...input, requestedRole: "admin" },
  });
}

export async function fetchAdminHero() {
  const data = await apiRequest<{ hero: AdminHero }>("/admin/site/hero-banner");
  return data.hero;
}

export async function patchAdminHero(hero: Partial<AdminHero>) {
  const data = await apiRequest<{ hero: AdminHero }>("/admin/site/hero-banner", {
    method: "PATCH",
    body: { hero },
  });
  return data.hero;
}

export async function fetchAdminCategories() {
  const data = await apiRequest<{
    items: AdminCategory[];
    pagination: ApiPagination;
  }>("/admin/categories", { query: { limit: 100 } });
  return data.items;
}

export async function patchAdminCategory(
  id: string,
  body: Partial<
    Pick<
      AdminCategory,
      "name" | "description" | "tagline" | "image" | "imageFileId" | "isActive"
    >
  >,
) {
  return apiRequest<AdminCategory>(`/admin/categories/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body,
  });
}

export async function fetchAdminUploadAuth() {
  return apiRequest<{
    token: string;
    expire: number;
    signature: string;
    publicKey: string;
  }>("/admin/imagekit/upload-auth", { method: "POST", body: {} });
}

export async function fetchSellerProducts(page = 1, limit = 40) {
  return apiRequest<{
    items: ApiProductDetail[];
    pagination: ApiPagination;
  }>("/seller/products", { query: { page, limit } });
}

export async function fetchSellerProduct(id: string) {
  return apiRequest<ApiProductDetail>(`/seller/products/${encodeURIComponent(id)}`);
}

export async function createSellerProduct(body: Record<string, unknown>) {
  return apiRequest<ApiProductDetail>("/seller/products", {
    method: "POST",
    body,
  });
}

export async function updateSellerProduct(
  id: string,
  body: Record<string, unknown>,
) {
  return apiRequest<ApiProductDetail>(
    `/seller/products/${encodeURIComponent(id)}`,
    { method: "PATCH", body },
  );
}

export async function deleteSellerProduct(id: string) {
  return apiRequest<null>(`/seller/products/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

export type PublicHeroSlide = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  cta: string;
  href: string;
};

export async function fetchPublicHero() {
  const data = await apiRequest<{ slides: PublicHeroSlide[] }>("/public/hero");
  return data.slides?.[0] ?? null;
}

export type PublicCategory = {
  name: string;
  slug: string;
  description?: string;
  tagline?: string;
  image?: string;
};

export async function fetchPublicCategories() {
  const data = await apiRequest<{ items: PublicCategory[] }>("/public/categories");
  return data.items || [];
}

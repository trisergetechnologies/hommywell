import { apiRequest } from "./client";
import type { ApiAuthUser } from "./types";

export async function registerCustomer(input: {
  name: string;
  email: string;
  password: string;
  phone?: string;
}) {
  return apiRequest<{ user: ApiAuthUser }>("/auth/register", {
    method: "POST",
    body: input,
  });
}

export async function loginCustomer(input: {
  email: string;
  password: string;
}) {
  return apiRequest<{ user: ApiAuthUser }>("/auth/login", {
    method: "POST",
    body: { ...input, requestedRole: "customer" },
  });
}

export async function logoutCustomer() {
  return apiRequest<null>("/auth/logout", { method: "POST", body: {} });
}

export async function fetchMe() {
  return apiRequest<ApiAuthUser>("/user/me");
}

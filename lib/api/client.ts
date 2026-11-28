import type { ApiEnvelope } from "./types";

const SAME_ORIGIN_API = "/api/v1";
const DEFAULT_INTERNAL = "http://127.0.0.1:4600/api/v1";

export class ApiError extends Error {
  success = false as const;
  status: number;
  code?: string;

  constructor(message: string, status = 400, code?: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

function stripSlash(value: string) {
  return value.replace(/\/$/, "");
}

function isLocalHostUrl(value: string) {
  return /localhost|127\.0\.0\.1/i.test(value);
}

/**
 * Browser always uses same-origin `/api/v1` (Next/nginx → backend).
 * Never call localhost from the user's browser — that causes ERR_CONNECTION_REFUSED.
 *
 * Server uses API_INTERNAL_URL, or a non-localhost NEXT_PUBLIC_API_URL.
 */
export function getApiBaseUrl() {
  const publicUrl = stripSlash(process.env.NEXT_PUBLIC_API_URL || "");
  const internalUrl = stripSlash(process.env.API_INTERNAL_URL || "");

  // Client bundle: always same-origin. Ignores localhost baked into env at build.
  if (typeof window !== "undefined") {
    if (/^https?:\/\//i.test(publicUrl) && !isLocalHostUrl(publicUrl)) {
      return publicUrl;
    }
    return SAME_ORIGIN_API;
  }

  // Server / SSR
  if (internalUrl) {
    return internalUrl.endsWith("/api/v1")
      ? internalUrl
      : `${internalUrl}/api/v1`;
  }
  if (/^https?:\/\//i.test(publicUrl) && !isLocalHostUrl(publicUrl)) {
    return publicUrl;
  }
  return DEFAULT_INTERNAL;
}

type RequestOptions = {
  method?: string;
  body?: unknown;
  query?: Record<string, string | number | boolean | undefined | null>;
  headers?: Record<string, string>;
  cache?: RequestCache;
  next?: NextFetchRequestConfig;
};

function buildUrl(path: string, query?: RequestOptions["query"]) {
  const base = stripSlash(getApiBaseUrl());
  const normalized = path.startsWith("/") ? path : `/${path}`;

  let url: URL;
  if (/^https?:\/\//i.test(base)) {
    url = new URL(`${base}${normalized}`);
  } else {
    const fullPath = `${base}${normalized}`;
    const origin =
      typeof window !== "undefined"
        ? window.location.origin
        : stripSlash(
            process.env.STOREFRONT_URL ||
              process.env.NEXT_PUBLIC_SITE_URL ||
              "http://127.0.0.1:3000",
          );
    url = new URL(fullPath, origin);
  }

  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value === undefined || value === null || value === "") continue;
      url.searchParams.set(key, String(value));
    }
  }

  // In the browser prefer path-only URLs so we never accidentally hit another host
  if (typeof window !== "undefined" && url.origin === window.location.origin) {
    return `${url.pathname}${url.search}`;
  }

  return url.toString();
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { method = "GET", body, query, headers, cache, next } = options;

  const res = await fetch(buildUrl(path, query), {
    method,
    credentials: "include",
    headers: {
      ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
    cache,
    next,
  });

  let json: ApiEnvelope<T> | null = null;
  try {
    json = (await res.json()) as ApiEnvelope<T>;
  } catch {
    throw new ApiError("Invalid response from server", res.status);
  }

  if (!res.ok || !json?.success) {
    throw new ApiError(
      json?.message || `Request failed (${res.status})`,
      res.status,
      json?.code,
    );
  }

  return json.data;
}

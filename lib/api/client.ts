import type { ApiEnvelope } from "./types";

const DEFAULT_PUBLIC_PATH = "/api/v1";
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

/**
 * Browser: same-origin `/api/v1` (Next rewrite → backend) unless an absolute
 * NEXT_PUBLIC_API_URL is set.
 * Server: prefer API_INTERNAL_URL, then absolute NEXT_PUBLIC_API_URL, then localhost.
 */
export function getApiBaseUrl() {
  const publicUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "";
  const internalUrl = process.env.API_INTERNAL_URL?.replace(/\/$/, "") || "";

  if (typeof window === "undefined") {
    if (internalUrl) {
      return internalUrl.endsWith("/api/v1")
        ? internalUrl
        : `${internalUrl}/api/v1`;
    }
    if (/^https?:\/\//i.test(publicUrl)) return publicUrl;
    return DEFAULT_INTERNAL;
  }

  if (/^https?:\/\//i.test(publicUrl)) return publicUrl;
  if (publicUrl.startsWith("/")) return publicUrl;
  return DEFAULT_PUBLIC_PATH;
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
  const base = getApiBaseUrl().replace(/\/$/, "");
  const normalized = path.startsWith("/") ? path : `/${path}`;

  let url: URL;
  if (/^https?:\/\//i.test(base)) {
    url = new URL(`${base}${normalized}`);
  } else {
    const fullPath = `${base}${normalized}`;
    const origin =
      typeof window !== "undefined"
        ? window.location.origin
        : (
            process.env.STOREFRONT_URL ||
            process.env.NEXT_PUBLIC_SITE_URL ||
            "http://127.0.0.1:3000"
          ).replace(/\/$/, "");
    url = new URL(fullPath, origin);
  }

  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value === undefined || value === null || value === "") continue;
      url.searchParams.set(key, String(value));
    }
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

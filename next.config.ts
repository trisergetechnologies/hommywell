import type { NextConfig } from "next";

/** Upstream backend origin (no /api/v1). Used by rewrite proxy. */
const apiOrigin = (
  process.env.API_INTERNAL_URL ||
  process.env.BACKEND_ORIGIN ||
  "http://127.0.0.1:4600"
)
  .replace(/\/$/, "")
  .replace(/\/api\/v1$/i, "");

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "ik.imagekit.io",
      },
    ],
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  async rewrites() {
    return [
      {
        source: "/api/v1/:path*",
        destination: `${apiOrigin}/api/v1/:path*`,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

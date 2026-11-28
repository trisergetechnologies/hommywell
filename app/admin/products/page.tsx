"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";

import { fetchSellerProducts } from "@/lib/api/admin";
import { ApiError } from "@/lib/api";
import type { ApiProductDetail } from "@/lib/api/types";

export default function AdminProductsPage() {
  const [items, setItems] = useState<ApiProductDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await fetchSellerProducts(1, 60);
        if (!cancelled) setItems(data.items || []);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof ApiError
              ? err.message
              : "Could not load products. Ensure your admin user also has the seller role.",
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            Products
          </h1>
          <p className="mt-2 text-sm text-muted">
            Create and manage catalog items with photos.
          </p>
        </div>
        <Link href="/admin/products/new" className="hw-btn-primary gap-2">
          <Plus size={16} />
          New product
        </Link>
      </div>

      {error ? (
        <p className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </p>
      ) : null}

      {loading ? (
        <p className="mt-8 text-sm text-muted">Loading…</p>
      ) : items.length === 0 ? (
        <p className="mt-8 text-sm text-muted">
          No products yet. Create your first one.
        </p>
      ) : (
        <ul className="mt-8 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
          {items.map((product) => {
            const id = String(
              (product as { _id?: string })._id || product.publicId || "",
            );
            const img = product.images?.[0]?.url;
            return (
              <li key={id}>
                <Link
                  href={`/admin/products/${encodeURIComponent(id)}`}
                  className="flex items-center gap-4 px-4 py-3 transition hover:bg-surface sm:px-5"
                >
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-surface">
                    {img ? (
                      <Image
                        src={img}
                        alt=""
                        fill
                        className="object-contain p-1"
                        sizes="56px"
                        unoptimized
                      />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-ink">
                      {product.name}
                    </p>
                    <p className="text-xs text-muted">
                      ₹{Number(product.price || 0).toLocaleString("en-IN")}
                      {product.isFeatured ? " · Featured" : ""}
                      {product.isActive === false ? " · Inactive" : ""}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-accent">Edit →</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

import ProductForm from "@/components/admin/ProductForm";
import { fetchSellerProduct } from "@/lib/api/admin";
import { ApiError } from "@/lib/api";
import type { ApiProductDetail } from "@/lib/api/types";

function EditProductInner() {
  const params = useParams();
  const id = String(params?.id || "");
  const [product, setProduct] = useState<ApiProductDetail | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    (async () => {
      try {
        const data = await fetchSellerProduct(id);
        if (!cancelled) setProduct(data);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof ApiError ? err.message : "Not found");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <div>
      <Link
        href="/admin/products"
        className="text-xs font-bold uppercase tracking-[0.14em] text-muted hover:text-accent"
      >
        ← Products
      </Link>
      <h1 className="font-display mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
        Edit product
      </h1>
      {loading ? (
        <p className="mt-8 text-sm text-muted">Loading…</p>
      ) : error ? (
        <p className="mt-8 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      ) : (
        <div className="mt-8">
          <ProductForm mode="edit" productId={id} initial={product} />
        </div>
      )}
    </div>
  );
}

export default function AdminEditProductPage() {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
      <EditProductInner />
    </Suspense>
  );
}

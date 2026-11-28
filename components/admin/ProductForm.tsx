"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import {
  createSellerProduct,
  fetchAdminCategories,
  type AdminCategory,
  updateSellerProduct,
} from "@/lib/api/admin";
import { uploadImageToImageKit } from "@/lib/admin/imagekitUpload";
import { ApiError } from "@/lib/api";
import type { ApiProductDetail, ApiProductImage } from "@/lib/api/types";

type Props = {
  mode: "create" | "edit";
  productId?: string;
  initial?: ApiProductDetail | null;
};

export default function ProductForm({ mode, productId, initial }: Props) {
  const router = useRouter();
  const [categories, setCategories] = useState<AdminCategory[]>([]);
  const [name, setName] = useState(initial?.name || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [price, setPrice] = useState(String(initial?.price ?? ""));
  const [mrp, setMrp] = useState(
    initial?.mrp != null ? String(initial.mrp) : "",
  );
  const [stock, setStock] = useState(String(initial?.stock ?? "10"));
  const [brand, setBrand] = useState(initial?.brand || "Hommywell");
  const [badge, setBadge] = useState(initial?.badge || "");
  const [isFeatured, setIsFeatured] = useState(Boolean(initial?.isFeatured));
  const [categoryId, setCategoryId] = useState("");
  const [images, setImages] = useState<ApiProductImage[]>(
    initial?.images || [],
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const cats = await fetchAdminCategories();
        if (cancelled) return;
        setCategories(cats);
        const fromInitial = initial?.categories?.[0];
        if (fromInitial && typeof fromInitial === "object" && "_id" in fromInitial) {
          setCategoryId(String((fromInitial as { _id: string })._id));
        } else if (cats[0]) {
          setCategoryId(cats[0]._id);
        }
      } catch {
        // ignore — create will fail validation
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [initial]);

  async function onUpload(file: File) {
    setBusy(true);
    setError("");
    try {
      const uploaded = await uploadImageToImageKit(file);
      setImages((current) => [
        ...current,
        { url: uploaded.url, fileId: uploaded.fileId, alt: name || file.name },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const body = {
        name: name.trim(),
        description: description.trim(),
        price: Number(price),
        mrp: mrp !== "" ? Number(mrp) : undefined,
        stock: Number(stock),
        brand: brand.trim() || undefined,
        badge: badge.trim() || undefined,
        isFeatured,
        categories: categoryId ? [categoryId] : [],
        images,
        shippingUseDefault: true,
      };

      if (mode === "create") {
        const created = await createSellerProduct(body);
        const id = String((created as { _id?: string })._id || "");
        router.push(id ? `/admin/products/${id}` : "/admin/products");
        return;
      }

      if (!productId) throw new ApiError("Missing product id");
      await updateSellerProduct(productId, body);
      setError("");
      router.refresh();
      alert("Product saved");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Save failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={(e) => void onSubmit(e)} className="mx-auto max-w-3xl space-y-6">
      <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
        <h2 className="font-display text-lg font-bold">Basics</h2>
        <div className="mt-4 space-y-3">
          <label className="block text-xs font-bold text-muted">
            Name *
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="hw-field"
            />
          </label>
          <label className="block text-xs font-bold text-muted">
            Description *
            <textarea
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="hw-textarea"
              rows={4}
            />
          </label>
          <div className="grid gap-3 sm:grid-cols-3">
            <label className="block text-xs font-bold text-muted">
              Price (₹) *
              <input
                required
                type="number"
                min={0}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="hw-field"
              />
            </label>
            <label className="block text-xs font-bold text-muted">
              MRP (₹)
              <input
                type="number"
                min={0}
                value={mrp}
                onChange={(e) => setMrp(e.target.value)}
                className="hw-field"
              />
            </label>
            <label className="block text-xs font-bold text-muted">
              Stock *
              <input
                required
                type="number"
                min={0}
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="hw-field"
              />
            </label>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-bold text-muted">
              Category *
              <select
                required
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="hw-field"
              >
                <option value="">Select…</option>
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-xs font-bold text-muted">
              Brand
              <input
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="hw-field"
              />
            </label>
          </div>
          <label className="block text-xs font-bold text-muted">
            Badge
            <input
              value={badge}
              onChange={(e) => setBadge(e.target.value)}
              className="hw-field"
              placeholder="e.g. Top Rated"
            />
          </label>
          <label className="flex items-center gap-2 text-sm font-semibold text-ink">
            <input
              type="checkbox"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
            />
            Featured on homepage
          </label>
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
        <h2 className="font-display text-lg font-bold">Photos</h2>
        <p className="mt-1 text-xs text-muted">
          Uploads go to ImageKit. Add at least one photo for the storefront card.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {images.map((img, index) => (
            <div
              key={`${img.fileId || img.url}-${index}`}
              className="relative h-24 w-24 overflow-hidden rounded-xl border border-line bg-surface"
            >
              {img.url ? (
                <Image
                  src={img.url}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="96px"
                  unoptimized
                />
              ) : null}
              <button
                type="button"
                className="absolute right-1 top-1 rounded bg-black/70 px-1.5 text-[10px] font-bold text-white"
                onClick={() =>
                  setImages((current) => current.filter((_, i) => i !== index))
                }
              >
                ✕
              </button>
            </div>
          ))}
        </div>
        <label className="hw-btn-secondary mt-4 inline-flex cursor-pointer text-xs">
          Upload photo
          <input
            type="file"
            accept="image/*"
            className="hidden"
            disabled={busy}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void onUpload(file);
              e.target.value = "";
            }}
          />
        </label>
      </div>

      {error ? (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </p>
      ) : null}

      <button type="submit" disabled={busy} className="hw-btn-primary">
        {busy
          ? "Saving…"
          : mode === "create"
            ? "Create product"
            : "Save changes"}
      </button>
    </form>
  );
}

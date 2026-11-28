"use client";

import { useState } from "react";

import {
  type AdminCategory,
  patchAdminCategory,
} from "@/lib/api/admin";
import { uploadImageToImageKit } from "@/lib/admin/imagekitUpload";
import { ApiError } from "@/lib/api";

type Props = {
  category: AdminCategory;
  onUpdated: (next: AdminCategory) => void;
  onMessage: (msg: string) => void;
  onError: (msg: string) => void;
};

export default function CategoryEditorCard({
  category,
  onUpdated,
  onMessage,
  onError,
}: Props) {
  const id = String(category._id || "");
  const [name, setName] = useState(String(category.name || ""));
  const [tagline, setTagline] = useState(String(category.tagline || ""));
  const [description, setDescription] = useState(
    String(category.description || ""),
  );
  const [image, setImage] = useState(String(category.image || ""));
  const [busy, setBusy] = useState(false);

  if (!id) {
    return (
      <article className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
        Category missing id — cannot edit. Re-seed categories or check API.
      </article>
    );
  }

  async function saveAll() {
    setBusy(true);
    onError("");
    try {
      const updated = await patchAdminCategory(id, {
        name: name.trim(),
        tagline: tagline.trim(),
        description: description.trim(),
        image: image.trim(),
      });
      onUpdated({
        ...category,
        ...updated,
        _id: id,
        name: name.trim(),
        tagline: tagline.trim(),
        description: description.trim(),
        image: image.trim(),
      });
      onMessage(`Saved “${name.trim() || "category"}”. Hard-refresh the storefront.`);
    } catch (err) {
      onError(err instanceof ApiError ? err.message : "Save failed");
    } finally {
      setBusy(false);
    }
  }

  async function onUpload(file: File) {
    setBusy(true);
    onError("");
    try {
      const uploaded = await uploadImageToImageKit(file);
      setImage(uploaded.url);
      const updated = await patchAdminCategory(id, {
        image: uploaded.url,
        imageFileId: uploaded.fileId,
      });
      onUpdated({
        ...category,
        ...updated,
        _id: id,
        image: uploaded.url,
        imageFileId: uploaded.fileId,
      });
      onMessage(`Photo saved for “${name || "category"}”.`);
    } catch (err) {
      onError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="rounded-2xl border border-line bg-white p-4 shadow-sm">
      {/* Plain <img> — avoids Next/Image `fill` overlays blocking inputs */}
      <div className="mb-3 h-48 w-full overflow-hidden rounded-xl bg-surface">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover"
            draggable={false}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-muted">
            No image
          </div>
        )}
      </div>

      <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
        Category editor · id {id.slice(-6)}
      </p>

      <label className="mb-3 block text-xs font-bold text-muted">
        Name
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 h-11 w-full rounded-xl border border-line bg-white px-3 text-sm text-ink outline-none focus:border-accent"
        />
      </label>

      <label className="mb-3 block text-xs font-bold text-muted">
        Tagline
        <input
          type="text"
          value={tagline}
          onChange={(e) => setTagline(e.target.value)}
          className="mt-1 h-11 w-full rounded-xl border border-line bg-white px-3 text-sm text-ink outline-none focus:border-accent"
        />
      </label>

      <label className="mb-3 block text-xs font-bold text-muted">
        Description
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-accent"
        />
      </label>

      <label className="mb-3 block text-xs font-bold text-muted">
        Image URL
        <input
          type="text"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className="mt-1 h-11 w-full rounded-xl border border-line bg-white px-3 text-sm text-ink outline-none focus:border-accent"
          placeholder="https://..."
        />
      </label>

      <div className="flex flex-wrap gap-2">
        <label className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-line bg-white px-4 py-2.5 text-xs font-semibold text-ink hover:bg-surface">
          {busy ? "Working…" : "Upload photo"}
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            disabled={busy}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void onUpload(file);
              e.target.value = "";
            }}
          />
        </label>
        <button
          type="button"
          disabled={busy}
          onClick={() => void saveAll()}
          className="inline-flex items-center justify-center rounded-xl bg-ink px-4 py-2.5 text-xs font-semibold text-white hover:bg-accent disabled:opacity-60"
        >
          Save category
        </button>
      </div>
    </article>
  );
}

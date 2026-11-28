"use client";

import Image from "next/image";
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
  const id = String(category._id);
  const [name, setName] = useState(category.name || "");
  const [tagline, setTagline] = useState(category.tagline || "");
  const [description, setDescription] = useState(category.description || "");
  const [image, setImage] = useState(category.image || "");
  const [imageFileId, setImageFileId] = useState(category.imageFileId || "");
  const [busy, setBusy] = useState(false);

  async function saveText() {
    setBusy(true);
    onError("");
    try {
      const updated = await patchAdminCategory(id, {
        name: name.trim(),
        tagline: tagline.trim(),
        description: description.trim(),
      });
      onUpdated({ ...category, ...updated, _id: id });
      onMessage(`${name.trim() || "Category"} text saved.`);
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
      const updated = await patchAdminCategory(id, {
        image: uploaded.url,
        imageFileId: uploaded.fileId,
      });
      setImage(uploaded.url);
      setImageFileId(uploaded.fileId);
      onUpdated({ ...category, ...updated, _id: id, image: uploaded.url, imageFileId: uploaded.fileId });
      onMessage(`${name || "Category"} photo updated on the storefront.`);
    } catch (err) {
      onError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  }

  async function saveImageUrl() {
    setBusy(true);
    onError("");
    try {
      const updated = await patchAdminCategory(id, {
        image: image.trim(),
        imageFileId: imageFileId.trim(),
      });
      onUpdated({ ...category, ...updated, _id: id });
      onMessage(`${name || "Category"} image URL saved.`);
    } catch (err) {
      onError(err instanceof ApiError ? err.message : "Save failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="relative z-10 rounded-2xl border border-line bg-white p-4">
      <div className="relative z-0 aspect-[4/5] overflow-hidden rounded-xl bg-surface">
        {image ? (
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover"
            sizes="300px"
            unoptimized
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-muted">
            No image
          </div>
        )}
      </div>

      <div className="relative z-10 mt-3 space-y-3">
        <label className="block text-xs font-bold text-muted">
          Name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="hw-field"
            autoComplete="off"
          />
        </label>

        <label className="block text-xs font-bold text-muted">
          Tagline
          <input
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            className="hw-field"
            autoComplete="off"
            placeholder="e.g. Home Lighting"
          />
        </label>

        <label className="block text-xs font-bold text-muted">
          Description
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="hw-textarea"
            rows={3}
          />
        </label>

        <label className="block text-xs font-bold text-muted">
          Image URL (optional paste)
          <input
            type="url"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="hw-field"
            autoComplete="off"
            placeholder="https://..."
          />
        </label>

        <div className="flex flex-wrap gap-2">
          <label className="hw-btn-secondary cursor-pointer text-xs">
            {busy ? "Working…" : "Upload photo"}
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
          <button
            type="button"
            disabled={busy}
            onClick={() => void saveImageUrl()}
            className="hw-btn-secondary text-xs"
          >
            Save image URL
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => void saveText()}
            className="hw-btn-primary text-xs"
          >
            Save text
          </button>
        </div>
      </div>
    </article>
  );
}

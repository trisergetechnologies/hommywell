"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import CategoryEditorCard from "@/components/admin/CategoryEditorCard";
import {
  type AdminCategory,
  type AdminHero,
  fetchAdminCategories,
  fetchAdminHero,
  patchAdminHero,
} from "@/lib/api/admin";
import { uploadImageToImageKit } from "@/lib/admin/imagekitUpload";
import { ApiError } from "@/lib/api";

export default function AdminHomePhotosPage() {
  const [hero, setHero] = useState<AdminHero | null>(null);
  const [categories, setCategories] = useState<AdminCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [h, cats] = await Promise.all([
          fetchAdminHero(),
          fetchAdminCategories(),
        ]);
        if (cancelled) return;
        setHero(h);
        setCategories(
          (cats || []).map((c) => ({ ...c, _id: String(c._id) })),
        );
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof ApiError ? err.message : "Failed to load");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  async function saveHero() {
    if (!hero) return;
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const next = await patchAdminHero(hero);
      setHero(next);
      setMessage("Hero banner saved. Refresh the storefront to see it.");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function uploadHero(file: File) {
    setSaving(true);
    setError("");
    try {
      const uploaded = await uploadImageToImageKit(file);
      setHero((current) =>
        current
          ? {
              ...current,
              image: uploaded.url,
              imageFileId: uploaded.fileId,
            }
          : current,
      );
      setMessage("Hero image uploaded — click Save hero to publish.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p className="text-sm text-muted">Loading home content…</p>;
  }

  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
          Home photos{" "}
          <span className="text-sm font-bold text-accent">· editor v2</span>
        </h1>
        <p className="mt-2 text-sm text-muted">
          Each card has Name, Tagline, Description, and Image. Click{" "}
          <strong>Save category</strong> after editing. Then hard-refresh the
          storefront.
        </p>
      </div>

      {message ? (
        <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          {message}
        </p>
      ) : null}
      {error ? (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </p>
      ) : null}

      {hero ? (
        <section className="relative z-10 rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 className="font-display text-lg font-bold">Hero banner</h2>
          <div className="mt-4 grid gap-6 lg:grid-cols-[240px_1fr]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-surface">
              {hero.image ? (
                <Image
                  src={hero.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="240px"
                  unoptimized
                />
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-muted">
                  No image
                </div>
              )}
            </div>
            <div className="relative z-10 space-y-3">
              <label className="block text-xs font-bold uppercase tracking-[0.14em] text-muted">
                Replace image
                <input
                  type="file"
                  accept="image/*"
                  className="mt-2 block w-full text-sm"
                  disabled={saving}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) void uploadHero(file);
                  }}
                />
              </label>
              {(
                [
                  ["eyebrow", "Eyebrow"],
                  ["title", "Title"],
                  ["subtitle", "Subtitle"],
                  ["cta", "Button label"],
                  ["href", "Button link"],
                ] as const
              ).map(([key, label]) => (
                <label key={key} className="block text-xs font-bold text-muted">
                  {label}
                  {key === "subtitle" ? (
                    <textarea
                      value={hero[key]}
                      onChange={(e) =>
                        setHero({ ...hero, [key]: e.target.value })
                      }
                      className="hw-textarea"
                      rows={3}
                    />
                  ) : (
                    <input
                      type="text"
                      value={hero[key]}
                      onChange={(e) =>
                        setHero({ ...hero, [key]: e.target.value })
                      }
                      className="hw-field"
                      autoComplete="off"
                    />
                  )}
                </label>
              ))}
              <button
                type="button"
                disabled={saving}
                onClick={() => void saveHero()}
                className="hw-btn-primary"
              >
                Save hero
              </button>
            </div>
          </div>
        </section>
      ) : null}

      <section className="space-y-4">
        <h2 className="font-display text-lg font-bold">Category tiles</h2>
        {categories.length === 0 ? (
          <p className="text-sm text-muted">
            No categories found. Seed the backend or create categories first.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {categories.map((cat) => (
              <CategoryEditorCard
                key={String(cat._id)}
                category={cat}
                onUpdated={(next) =>
                  setCategories((list) =>
                    list.map((c) =>
                      String(c._id) === String(next._id) ? next : c,
                    ),
                  )
                }
                onMessage={setMessage}
                onError={setError}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

import Field from "@/components/common/Field";
import { ApiError } from "@/lib/api";
import { useAdminAuth } from "@/src/context/AdminAuthContext";

export default function AdminLoginPage() {
  const { login, busy } = useAdminAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    try {
      await login({ email: email.trim().toLowerCase(), password });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Login failed");
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-4">
      <form
        onSubmit={(e) => void onSubmit(e)}
        className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl"
      >
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">
          Hommywell admin
        </p>
        <h1 className="font-display mt-3 text-2xl font-extrabold text-ink">
          Sign in
        </h1>
        <p className="mt-2 text-sm text-muted">
          Use your admin account (must include admin or seller role).
        </p>

        <div className="mt-6 space-y-4">
          <Field
            label="Email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
          />
          <Field
            label="Password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
        </div>

        {error ? (
          <p className="mt-4 rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={busy}
          className="hw-btn-primary mt-6 w-full"
        >
          {busy ? "Signing in…" : "Sign in"}
        </button>

        <Link
          href="/"
          className="mt-4 block text-center text-xs font-semibold text-muted hover:text-accent"
        >
          ← Back to storefront
        </Link>
      </form>
    </div>
  );
}

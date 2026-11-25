"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import {
  Heart,
  LogOut,
  Package,
  ShoppingCart,
  UserRound,
} from "lucide-react";

import { useStore } from "@/src/context/StoreContext";

type Mode = "login" | "register";

export default function AccountPage() {
  const { user, ready, login, logout, cart, wishlist } = useStore();
  const [mode, setMode] = useState<Mode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const trimmedEmail = email.trim().toLowerCase();
    const trimmedName = name.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Enter a valid email address.");
      return;
    }

    if (password.trim().length < 4) {
      setError("Password must be at least 4 characters.");
      return;
    }

    if (mode === "register" && trimmedName.length < 2) {
      setError("Enter your full name.");
      return;
    }

    login({
      name: mode === "register" ? trimmedName : trimmedName || "Homywell Customer",
      email: trimmedEmail,
    });

    setPassword("");
  }

  if (!ready) {
    return (
      <main className="bg-[#FAF8F5]">
        <section className="mx-auto max-w-3xl px-4 py-16 text-sm text-[#75685E]">
          Loading account...
        </section>
      </main>
    );
  }

  if (user) {
    return (
      <main className="bg-[#FAF8F5]">
        <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A704D]">
            My account
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#3D2B1F]">
            Welcome, {user.name.split(" ")[0]}
          </h1>
          <p className="mt-2 text-sm text-[#75685E]">{user.email}</p>

          <div className="mt-8 rounded-2xl border border-[#E9DED2] bg-white p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F0E8DE] text-[#3D2B1F]">
                  <UserRound size={28} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#3D2B1F]">{user.name}</h2>
                  <p className="text-sm text-[#75685E]">{user.email}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center gap-2 rounded-xl border border-[#E9DED2] px-4 py-2.5 text-sm font-semibold text-[#3D2B1F] transition hover:border-[#9A704D]"
              >
                <LogOut size={16} />
                Sign out
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <AccountLink
              href="/cart"
              title="Your Cart"
              detail={`${cartCount} item${cartCount === 1 ? "" : "s"}`}
              icon={<ShoppingCart size={20} />}
            />
            <AccountLink
              href="/wishlist"
              title="Wishlist"
              detail={`${wishlist.length} saved`}
              icon={<Heart size={20} />}
            />
            <AccountLink
              href="/products"
              title="Continue Shopping"
              detail="Browse appliances"
              icon={<Package size={20} />}
            />
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="bg-[#FAF8F5]">
      <section className="mx-auto max-w-md px-4 py-10 sm:px-6 lg:py-16">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A704D]">
          Homywell account
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-[#3D2B1F]">
          {mode === "login" ? "Sign in" : "Create account"}
        </h1>
        <p className="mt-2 text-sm text-[#75685E]">
          {mode === "login"
            ? "Access your cart, wishlist, and orders."
            : "Save your details for faster checkout."}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-2 rounded-xl bg-[#F0E8DE] p-1">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError("");
            }}
            className={`rounded-lg py-2.5 text-sm font-semibold transition ${
              mode === "login"
                ? "bg-white text-[#3D2B1F] shadow-sm"
                : "text-[#75685E]"
            }`}
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setError("");
            }}
            className={`rounded-lg py-2.5 text-sm font-semibold transition ${
              mode === "register"
                ? "bg-white text-[#3D2B1F] shadow-sm"
                : "text-[#75685E]"
            }`}
          >
            Register
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-6 space-y-4 rounded-2xl border border-[#E9DED2] bg-white p-5"
        >
          {mode === "register" && (
            <label className="block text-sm">
              <span className="font-medium text-[#3D2B1F]">Full name</span>
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
                className="mt-2 h-12 w-full rounded-xl border border-[#E9DED2] px-4 text-sm outline-none focus:border-[#9A704D]"
              />
            </label>
          )}

          <label className="block text-sm">
            <span className="font-medium text-[#3D2B1F]">Email</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              className="mt-2 h-12 w-full rounded-xl border border-[#E9DED2] px-4 text-sm outline-none focus:border-[#9A704D]"
            />
          </label>

          <label className="block text-sm">
            <span className="font-medium text-[#3D2B1F]">Password</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete={
                mode === "login" ? "current-password" : "new-password"
              }
              className="mt-2 h-12 w-full rounded-xl border border-[#E9DED2] px-4 text-sm outline-none focus:border-[#9A704D]"
            />
          </label>

          {error && <p className="text-xs text-red-600">{error}</p>}

          <button
            type="submit"
            className="w-full rounded-xl bg-[#3D2B1F] py-3 text-sm font-semibold text-white transition hover:bg-[#9A704D]"
          >
            {mode === "login" ? "Sign in" : "Create account"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-[#75685E]">
          Prefer browsing first?{" "}
          <Link href="/products" className="font-semibold text-[#9A704D]">
            View products
          </Link>
        </p>
      </section>
    </main>
  );
}

function AccountLink({
  href,
  title,
  detail,
  icon,
}: {
  href: string;
  title: string;
  detail: string;
  icon: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="rounded-2xl border border-[#E9DED2] bg-white p-5 transition hover:border-[#9A704D]/50 hover:shadow-md"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0E8DE] text-[#3D2B1F]">
        {icon}
      </div>
      <h3 className="mt-4 text-base font-bold text-[#3D2B1F]">{title}</h3>
      <p className="mt-1 text-sm text-[#75685E]">{detail}</p>
    </Link>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Search,
  ShoppingCart,
  UserRound,
  Heart,
  Menu,
  X,
} from "lucide-react";
import Logo from "@/components/brand/Logo";
import { useStore } from "@/src/context/StoreContext";

const categories = [
  { name: "Home", href: "/" },
  { name: "Heaters", href: "/categories/heaters" },
  { name: "Geysers", href: "/categories/geysers" },
  { name: "Bulbs", href: "/categories/bulbs" },
  { name: "Fans", href: "/categories/fans" },
  { name: "All Products", href: "/products" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const { cart, wishlist } = useStore();
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (search.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(search.trim())}`;
    }
  }

  return (
    <header id="top" className="sticky top-0 z-50 border-b border-line/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Logo size="header" />

        <form
          onSubmit={handleSearch}
          className="mx-4 hidden h-11 max-w-xl flex-1 items-center overflow-hidden rounded-full border border-line bg-surface transition focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/15 md:flex"
        >
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search heaters, geysers, bulbs, fans..."
            className="h-full w-full bg-transparent px-5 text-sm text-ink outline-none placeholder:text-muted"
          />
          <button
            type="submit"
            aria-label="Search products"
            className="flex h-full items-center justify-center bg-ink px-5 text-white transition hover:bg-accent"
          >
            <Search size={18} />
          </button>
        </form>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <Link
            href="/wishlist"
            className="relative hidden items-center gap-2 rounded-full px-3 py-2 text-ink transition hover:bg-surface sm:flex"
          >
            <Heart size={20} strokeWidth={1.8} />
            {wishlist.length > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
            <span className="hidden text-xs font-semibold lg:inline">Wishlist</span>
          </Link>

          <Link
            href="/account"
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-ink transition hover:bg-surface sm:flex"
          >
            <UserRound size={20} strokeWidth={1.8} />
            <span className="hidden text-xs font-semibold lg:inline">Account</span>
          </Link>

          <Link
            href="/cart"
            className="relative flex items-center gap-2 rounded-full bg-ink px-3.5 py-2 text-white transition hover:bg-accent"
          >
            <ShoppingCart size={18} strokeWidth={1.8} />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-white ring-2 ring-white">
                {cartCount}
              </span>
            )}
            <span className="text-xs font-semibold">Cart</span>
          </Link>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="rounded-lg p-2 text-ink hover:bg-surface md:hidden"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <nav className="hidden border-t border-line/70 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8">
          <div className="flex items-center gap-7 py-2.5">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="relative text-sm font-medium text-ink-soft transition hover:text-accent after:absolute after:-bottom-2.5 after:left-0 after:h-0.5 after:w-0 after:bg-accent after:transition-all hover:after:w-full"
              >
                {category.name}
              </Link>
            ))}
          </div>
          <span className="text-[11px] font-semibold tracking-[0.18em] text-muted">
            QUALITY YOU CAN TRUST
          </span>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="border-t border-line bg-white px-4 py-5 md:hidden">
          <form
            onSubmit={handleSearch}
            className="mb-4 flex h-11 overflow-hidden rounded-xl border border-line bg-surface"
          >
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-transparent px-4 text-sm text-ink outline-none placeholder:text-muted"
            />
            <button
              type="submit"
              aria-label="Search products"
              className="bg-ink px-4 text-white"
            >
              <Search size={18} />
            </button>
          </form>

          <div className="space-y-1">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={category.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-xl px-3 py-3 text-sm font-medium text-ink transition hover:bg-surface hover:text-accent"
              >
                {category.name}
              </Link>
            ))}
          </div>

          <div className="my-4 border-t border-line" />

          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/account"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-surface p-3 text-sm font-medium text-ink"
            >
              <UserRound size={18} />
              My Account
            </Link>
            <Link
              href="/wishlist"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-surface p-3 text-sm font-medium text-ink"
            >
              <Heart size={18} />
              Wishlist
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

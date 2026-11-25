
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
    <header id="top" className="sticky top-0 z-50 bg-white shadow-sm">

      {/* Main Navbar */}
      <div className="border-b border-[#3D2B1F]/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">

          {/* Logo */}
          <Link href="/" className="shrink-0">
            <span className="text-3xl font-extrabold tracking-tight text-[#3D2B1F]">
              Homy<span className="text-[#9A704D]">well.</span>
            </span>
            <span className="block text-[10px] font-medium tracking-[0.25em] text-[#9A704D]">
              SMARTER LIVING
            </span>
          </Link>

          {/* Desktop Search */}
          <form
            onSubmit={handleSearch}
            className="mx-6 hidden h-12 max-w-2xl flex-1 items-center overflow-hidden rounded-full border border-[#3D2B1F]/15 bg-[#FAF8F5] transition focus-within:border-[#9A704D] focus-within:ring-2 focus-within:ring-[#9A704D]/15 md:flex"
          >
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search heaters, geysers, bulbs, fans..."
              className="h-full w-full bg-transparent px-5 text-sm text-[#3D2B1F] outline-none placeholder:text-[#3D2B1F]/50"
            />

            <button
              type="submit"
              aria-label="Search products"
              className="flex h-full items-center justify-center bg-[#3D2B1F] px-6 text-white transition hover:bg-[#9A704D]"
            >
              <Search size={20} />
            </button>
          </form>

          {/* Right Actions */}
          <div className="flex shrink-0 items-center gap-3 sm:gap-5">

            <Link
              href="/wishlist"
              className="relative hidden flex-col items-center gap-1 text-[#3D2B1F] transition hover:text-[#9A704D] sm:flex"
            >
              <Heart size={22} strokeWidth={1.8} />
              {wishlist.length > 0 && (
                <span className="absolute -right-2 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#9A704D] px-1 text-[10px] font-bold text-white">
                  {wishlist.length}
                </span>
              )}
              <span className="text-xs font-medium">Wishlist</span>
            </Link>

            <Link
              href="/account"
              className="hidden flex-col items-center gap-1 text-[#3D2B1F] transition hover:text-[#9A704D] sm:flex"
            >
              <UserRound size={22} strokeWidth={1.8} />
              <span className="text-xs font-medium">Account</span>
            </Link>

            <Link
              href="/cart"
              className="relative flex flex-col items-center gap-1 text-[#3D2B1F] transition hover:text-[#9A704D]"
            >
              <ShoppingCart size={23} strokeWidth={1.8} />
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#9A704D] px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
              <span className="text-xs font-medium">Cart</span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="rounded-lg p-2 text-[#3D2B1F] hover:bg-[#FAF8F5] md:hidden"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Category Navigation */}
      <nav className="hidden md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8">
          <div className="flex items-center gap-8 py-3">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="relative text-sm font-medium text-[#3D2B1F]/80 transition hover:text-[#9A704D] after:absolute after:-bottom-3 after:left-0 after:h-0.5 after:w-0 after:bg-[#9A704D] after:transition-all hover:after:w-full"
              >
                {category.name}
              </Link>
            ))}
          </div>

          <span className="text-xs font-semibold tracking-wide text-[#9A704D]">
            QUALITY YOU CAN TRUST
          </span>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-[#3D2B1F]/10 bg-white px-4 py-5 md:hidden">

          {/* Mobile Search */}
          <form
            onSubmit={handleSearch}
            className="mb-5 flex h-11 overflow-hidden rounded-lg border border-[#3D2B1F]/15 bg-[#FAF8F5]"
          >
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-transparent px-4 text-sm text-[#3D2B1F] outline-none"
            />
            <button
              type="submit"
              aria-label="Search products"
              className="bg-[#3D2B1F] px-4 text-white"
            >
              <Search size={19} />
            </button>
          </form>

          <div className="space-y-1">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={category.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-lg px-3 py-3 text-sm font-medium text-[#3D2B1F] transition hover:bg-[#FAF8F5] hover:text-[#9A704D]"
              >
                {category.name}
              </Link>
            ))}
          </div>

          <div className="my-4 border-t border-[#3D2B1F]/10" />

          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/account"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-lg bg-[#FAF8F5] p-3 text-sm font-medium text-[#3D2B1F]"
            >
              <UserRound size={18} />
              My Account
            </Link>

            <Link
              href="/wishlist"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-lg bg-[#FAF8F5] p-3 text-sm font-medium text-[#3D2B1F]"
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

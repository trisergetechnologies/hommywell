"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { LayoutGrid, LogOut, Package, Home } from "lucide-react";

import { useAdminAuth } from "@/src/context/AdminAuthContext";

const nav = [
  { href: "/admin/home", label: "Home photos", icon: Home },
  { href: "/admin/products", label: "Products", icon: Package },
];

export default function AdminShell({ children }: { children: ReactNode }) {
  const { user, ready, logout } = useAdminAuth();
  const pathname = usePathname() || "";
  const router = useRouter();
  const isLogin = pathname === "/admin/login" || pathname === "/admin";

  useEffect(() => {
    if (!ready) return;
    if (!user && !isLogin) router.replace("/admin/login");
    if (user && isLogin) router.replace("/admin/home");
  }, [ready, user, isLogin, router]);

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink text-sm text-white/70">
        Loading admin…
      </div>
    );
  }

  if (!user) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-[#f3f5f8] text-ink">
      <aside className="hidden w-56 shrink-0 flex-col bg-ink text-white md:flex">
        <div className="border-b border-white/10 px-5 py-5">
          <p className="font-display text-lg font-bold tracking-tight">
            Hommy<span className="text-accent">well</span>
          </p>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">
            Admin
          </p>
        </div>
        <nav className="flex flex-1 flex-col gap-1 p-3">
          {nav.map(({ href, label, icon: Icon }) => {
            const active = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                  active
                    ? "bg-accent text-white"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={16} />
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-white/10 p-4">
          <p className="truncate text-xs text-white/50">{user.email}</p>
          <button
            type="button"
            onClick={() => void logout()}
            className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-white/70 transition hover:text-white"
          >
            <LogOut size={14} />
            Sign out
          </button>
          <Link
            href="/"
            className="mt-3 flex items-center gap-2 text-xs font-semibold text-white/40 transition hover:text-white/70"
          >
            <LayoutGrid size={14} />
            View storefront
          </Link>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-line bg-white px-4 py-3 md:hidden">
          <p className="font-display text-base font-bold">Admin</p>
          <button
            type="button"
            onClick={() => void logout()}
            className="text-xs font-bold text-muted"
          >
            Sign out
          </button>
        </header>
        <nav className="flex gap-2 overflow-x-auto border-b border-line bg-white px-4 py-2 md:hidden">
          {nav.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold ${
                pathname.startsWith(href)
                  ? "bg-ink text-white"
                  : "bg-surface text-ink"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

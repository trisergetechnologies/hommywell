"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import {
  Heart,
  LogOut,
  Package,
  ShoppingCart,
  UserRound,
} from "lucide-react";

import Logo from "@/components/brand/Logo";
import Field from "@/components/common/Field";
import { ApiError, fetchMyOrders, type ApiOrder } from "@/lib/api";
import { formatPrice } from "@/lib/cart";
import { useStore } from "@/src/context/StoreContext";

type Mode = "login" | "register";

export default function AccountPage() {
  const {
    user,
    ready,
    login,
    register,
    logout,
    cart,
    wishlist,
    authBusy,
    refreshOrdersHint,
  } = useStore();
  const [mode, setMode] = useState<Mode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [orders, setOrders] = useState<ApiOrder[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    if (!user) {
      setOrders([]);
      return;
    }

    let cancelled = false;
    setOrdersLoading(true);

    (async () => {
      try {
        const data = await fetchMyOrders(1, 10);
        if (!cancelled) setOrders(data.items || []);
      } catch {
        if (!cancelled) setOrders([]);
      } finally {
        if (!cancelled) setOrdersLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [user, refreshOrdersHint]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const trimmedEmail = email.trim().toLowerCase();
    const trimmedName = name.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Enter a valid email address.");
      return;
    }

    if (password.trim().length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (mode === "register" && trimmedName.length < 2) {
      setError("Enter your full name.");
      return;
    }

    try {
      if (mode === "register") {
        await register({
          name: trimmedName,
          email: trimmedEmail,
          password,
        });
      } else {
        await login({ email: trimmedEmail, password });
      }
      setPassword("");
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Authentication failed.",
      );
    }
  }

  if (!ready) {
    return (
      <main className="hw-page">
        <section className="mx-auto max-w-3xl px-4 py-16 text-sm text-muted">
          Loading account...
        </section>
      </main>
    );
  }

  if (user) {
    return (
      <main className="hw-page">
        <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            My account
          </p>
          <h1 className="font-display mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Welcome, {user.name.split(" ")[0]}
          </h1>
          <p className="mt-2 text-sm text-muted">{user.email}</p>

          <div className="hw-card mt-8 p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface text-ink">
                  <UserRound size={28} />
                </div>
                <div>
                  <h2 className="font-display text-lg font-semibold text-ink">
                    {user.name}
                  </h2>
                  <p className="text-sm text-muted">{user.email}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => void logout()}
                disabled={authBusy}
                className="hw-btn-secondary gap-2 px-4 py-2.5"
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

          <div className="hw-card mt-8 p-6">
            <h2 className="font-display text-lg font-semibold text-ink">
              Recent orders
            </h2>
            {ordersLoading ? (
              <p className="mt-4 text-sm text-muted">Loading orders...</p>
            ) : orders.length === 0 ? (
              <p className="mt-4 text-sm text-muted">
                No orders yet. Place a COD order from checkout.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {orders.map((order) => (
                  <li key={order._id} className="rounded-xl border border-line px-4 py-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-ink">
                        {order.orderNumber}
                      </p>
                      <p className="text-sm font-bold text-ink">
                        {formatPrice(order.grandTotal || 0)}
                      </p>
                    </div>
                    <p className="mt-1 text-xs text-muted">
                      {(order.orderStatus || "placed").replaceAll("_", " ")} ·{" "}
                      {(order.paymentMethod || "cod").toUpperCase()} ·{" "}
                      {order.createdAt
                        ? new Date(order.createdAt).toLocaleDateString("en-IN")
                        : ""}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="hw-page">
      <section className="mx-auto grid min-h-[calc(100vh-8rem)] max-w-6xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-16">
        <div className="relative hidden overflow-hidden rounded-[2rem] bg-ink p-10 text-white lg:block">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-10 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
          <div className="relative">
            <Logo size="lg" href={false} />
          </div>
          <h2 className="font-display relative mt-6 text-4xl font-bold leading-tight tracking-tight">
            Appliances built for everyday comfort.
          </h2>
          <p className="relative mt-4 max-w-sm text-sm leading-7 text-white/70">
            Sign in to sync cart, wishlist, and orders across devices — and
            checkout with cash on delivery.
          </p>
          <div className="relative mt-10 space-y-3 text-sm text-white/80">
            <p>Free shipping over ₹999</p>
            <p>7-day easy replacement</p>
            <p>Genuine warranty support</p>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            Hommywell account
          </p>
          <h1 className="font-display mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {mode === "login" ? "Sign in" : "Create account"}
          </h1>
          <p className="mt-2 text-sm text-muted">
            {mode === "login"
              ? "Access your cart, wishlist, and orders."
              : "Save your details for faster checkout."}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-1 rounded-2xl bg-white p-1 shadow-[inset_0_0_0_1px_var(--color-line)]">
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setError("");
              }}
              className={`rounded-xl py-2.5 text-sm font-semibold transition ${
                mode === "login"
                  ? "bg-ink text-white"
                  : "text-muted hover:text-ink"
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
              className={`rounded-xl py-2.5 text-sm font-semibold transition ${
                mode === "register"
                  ? "bg-ink text-white"
                  : "text-muted hover:text-ink"
              }`}
            >
              Register
            </button>
          </div>

          <form
            onSubmit={(event) => void handleSubmit(event)}
            noValidate
            className="hw-card mt-6 space-y-4 p-6"
          >
            {mode === "register" && (
              <Field
                label="Full name"
                name="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
                placeholder="Your full name"
              />
            )}

            <Field
              label="Email"
              type="email"
              name="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              placeholder="you@example.com"
            />

            <Field
              label="Password"
              type="password"
              name="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete={
                mode === "login" ? "current-password" : "new-password"
              }
              placeholder="At least 6 characters"
            />

            {error && (
              <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={authBusy}
              className="hw-btn-primary w-full"
            >
              {authBusy
                ? "Please wait..."
                : mode === "login"
                  ? "Sign in"
                  : "Create account"}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-muted">
            Prefer browsing first?{" "}
            <Link href="/products" className="font-semibold text-accent hover:text-accent-deep">
              View products
            </Link>
          </p>
        </div>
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
      className="hw-card group p-5 transition hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg hover:shadow-ink/5"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-ink transition group-hover:bg-accent group-hover:text-white">
        {icon}
      </div>
      <h3 className="font-display mt-4 text-base font-semibold text-ink">
        {title}
      </h3>
      <p className="mt-1 text-sm text-muted">{detail}</p>
    </Link>
  );
}

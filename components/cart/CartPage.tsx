"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";

import CartLineItem from "@/components/cart/CartLineItem";
import CartSummary from "@/components/cart/CartSummary";
import { getCartSummary } from "@/lib/cart";
import { useStore } from "@/src/context/StoreContext";

export default function CartPage() {
  const { cart, ready } = useStore();
  const summary = getCartSummary(cart);

  return (
    <main className="hw-page">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
          Your bag
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold text-ink">Cart</h1>

        {!ready ? (
          <p className="mt-8 text-sm text-muted">Loading your cart...</p>
        ) : cart.length === 0 ? (
          <div className="hw-card mt-8 border-dashed px-6 py-16 text-center">
            <ShoppingBag className="mx-auto text-accent" size={32} />
            <h2 className="font-display mt-4 text-xl font-semibold text-ink">
              Your cart is empty
            </h2>
            <p className="mt-2 text-sm text-muted">
              Add a product to continue to checkout.
            </p>
            <Link href="/products" className="hw-btn-primary mt-6">
              Browse products
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
            <div className="space-y-4">
              {cart.map((item) => (
                <CartLineItem key={item.product.id} item={item} />
              ))}
            </div>

            <CartSummary
              subtotal={summary.subtotal}
              shipping={summary.shipping}
              total={summary.total}
            >
              <Link href="/checkout" className="hw-btn-primary w-full">
                Checkout
              </Link>
            </CartSummary>
          </div>
        )}
      </section>
    </main>
  );
}

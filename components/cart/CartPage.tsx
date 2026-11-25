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
    <main className="bg-[#FAF8F5]">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A704D]">
          Your bag
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-[#3D2B1F]">Cart</h1>

        {!ready ? (
          <p className="mt-8 text-sm text-[#75685E]">Loading your cart...</p>
        ) : cart.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-[#D8C7B7] bg-white px-6 py-16 text-center">
            <ShoppingBag className="mx-auto text-[#9A704D]" size={32} />
            <h2 className="mt-4 text-xl font-bold text-[#3D2B1F]">
              Your cart is empty
            </h2>
            <p className="mt-2 text-sm text-[#75685E]">
              Add a product to continue to checkout.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex rounded-xl bg-[#3D2B1F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#9A704D]"
            >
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
              <Link
                href="/checkout"
                className="flex w-full items-center justify-center rounded-xl bg-[#3D2B1F] py-3 text-sm font-semibold text-white transition hover:bg-[#9A704D]"
              >
                Checkout
              </Link>
            </CartSummary>
          </div>
        )}
      </section>
    </main>
  );
}

"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

import CartLineItem from "@/components/cart/CartLineItem";
import CartSummary from "@/components/cart/CartSummary";
import Field from "@/components/common/Field";
import { formatPrice, getCartSummary } from "@/lib/cart";
import { addAddress, ApiError, createCodOrder } from "@/lib/api";
import { useStore } from "@/src/context/StoreContext";

interface CheckoutForm {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  payment: "cod";
}

const emptyForm: CheckoutForm = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "Delhi",
  pincode: "",
  payment: "cod",
};

const states = [
  "Delhi",
  "Maharashtra",
  "Karnataka",
  "Tamil Nadu",
  "Uttar Pradesh",
  "West Bengal",
  "Gujarat",
  "Rajasthan",
  "Telangana",
  "Other",
];

function validate(form: CheckoutForm) {
  const errors: Partial<Record<keyof CheckoutForm, string>> = {};

  if (form.fullName.trim().length < 2) {
    errors.fullName = "Enter your full name.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
    errors.phone = "Enter a 10-digit mobile number.";
  }

  if (form.address.trim().length < 8) {
    errors.address = "Enter a complete delivery address.";
  }

  if (form.city.trim().length < 2) {
    errors.city = "Enter your city.";
  }

  if (!/^\d{6}$/.test(form.pincode.trim())) {
    errors.pincode = "Enter a 6-digit PIN code.";
  }

  return errors;
}

export default function CheckoutPage() {
  const { cart, ready, clearCart, user } = useStore();
  const summary = getCartSummary(cart);
  const [form, setForm] = useState<CheckoutForm>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutForm, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [order, setOrder] = useState<{
    id: string;
    total: number;
  } | null>(null);

  useEffect(() => {
    if (!user) return;
    setForm((current) => ({
      ...current,
      fullName: current.fullName || user.name,
      email: current.email || user.email,
    }));
  }, [user]);

  function updateField<Key extends keyof CheckoutForm>(key: Key, value: CheckoutForm[Key]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  async function placeOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError("");

    if (cart.length === 0) return;

    if (!user) {
      setSubmitError("Please sign in before placing an order.");
      return;
    }

    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const slug = `home-${Date.now().toString().slice(-6)}`;
      await addAddress({
        slug,
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        street: form.address.trim(),
        city: form.city.trim(),
        state: form.state,
        postalCode: form.pincode.trim(),
        country: "India",
        isDefault: true,
      });

      const result = await createCodOrder(slug);
      const placed = result.order;
      setOrder({
        id: placed.orderNumber || placed._id,
        total: placed.grandTotal ?? summary.total,
      });
      await clearCart();
    } catch (error) {
      setSubmitError(
        error instanceof ApiError
          ? error.message
          : "Could not place order. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (order) {
    return (
      <main className="hw-page">
        <section className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
          <CheckCircle2 className="mx-auto text-accent" size={48} />
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            Order placed
          </p>
          <h1 className="font-display mt-2 text-3xl font-bold text-ink">
            Thank you for your order
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted">
            Order <strong className="text-ink">{order.id}</strong> is confirmed
            for {formatPrice(order.total)}. Pay in cash when the order arrives.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/account" className="hw-btn-secondary">
              View account
            </Link>
            <Link href="/products" className="hw-btn-primary">
              Continue shopping
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="hw-page">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
          Secure checkout
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold text-ink">Checkout</h1>

        {!ready ? (
          <p className="mt-8 text-sm text-muted">Loading checkout...</p>
        ) : !user ? (
          <div className="hw-card mt-8 border-dashed px-6 py-16 text-center">
            <h2 className="font-display text-xl font-semibold text-ink">
              Sign in to checkout
            </h2>
            <p className="mt-2 text-sm text-muted">
              Create an account or sign in to place a cash-on-delivery order.
            </p>
            <Link href="/account" className="hw-btn-primary mt-6">
              Go to account
            </Link>
          </div>
        ) : cart.length === 0 ? (
          <div className="hw-card mt-8 border-dashed px-6 py-16 text-center">
            <h2 className="font-display text-xl font-semibold text-ink">
              Nothing to check out
            </h2>
            <p className="mt-2 text-sm text-muted">
              Your cart is empty. Add a product before placing an order.
            </p>
            <Link href="/products" className="hw-btn-primary mt-6">
              Browse products
            </Link>
          </div>
        ) : (
          <form
            onSubmit={(event) => void placeOrder(event)}
            noValidate
            className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]"
          >
            <div className="space-y-6">
              <div className="space-y-4">
                {cart.map((item) => (
                  <CartLineItem key={item.product.id} item={item} />
                ))}
              </div>

              <fieldset className="hw-card p-5">
                <legend className="font-display px-1 text-lg font-semibold text-ink">
                  Delivery details
                </legend>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Full name"
                    value={form.fullName}
                    error={errors.fullName}
                    onChange={(event) => updateField("fullName", event.target.value)}
                    autoComplete="name"
                    placeholder="Full name"
                  />
                  <Field
                    label="Email"
                    type="email"
                    value={form.email}
                    error={errors.email}
                    onChange={(event) => updateField("email", event.target.value)}
                    autoComplete="email"
                    placeholder="you@example.com"
                  />
                  <Field
                    label="Mobile number"
                    value={form.phone}
                    error={errors.phone}
                    onChange={(event) => updateField("phone", event.target.value)}
                    autoComplete="tel"
                    inputMode="numeric"
                    placeholder="10-digit mobile"
                  />
                  <label className="block text-sm">
                    <span className="font-medium text-ink">State</span>
                    <select
                      value={form.state}
                      onChange={(event) => updateField("state", event.target.value)}
                      className="hw-field"
                    >
                      {states.map((state) => (
                        <option key={state} value={state}>
                          {state}
                        </option>
                      ))}
                    </select>
                  </label>
                  <Field
                    label="City"
                    value={form.city}
                    error={errors.city}
                    onChange={(event) => updateField("city", event.target.value)}
                    autoComplete="address-level2"
                    placeholder="City"
                  />
                  <Field
                    label="PIN code"
                    value={form.pincode}
                    error={errors.pincode}
                    onChange={(event) => updateField("pincode", event.target.value)}
                    autoComplete="postal-code"
                    inputMode="numeric"
                    placeholder="6-digit PIN"
                  />
                  <div className="sm:col-span-2">
                    <Field
                      as="textarea"
                      label="Address"
                      value={form.address}
                      error={errors.address}
                      onChange={(event) => updateField("address", event.target.value)}
                      autoComplete="street-address"
                      rows={3}
                      placeholder="House / street / landmark"
                    />
                  </div>
                </div>
              </fieldset>

              <fieldset className="hw-card p-5">
                <legend className="font-display px-1 text-lg font-semibold text-ink">
                  Payment
                </legend>
                <div className="mt-4">
                  <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line px-4 py-3">
                    <input
                      type="radio"
                      name="payment"
                      checked
                      readOnly
                      className="mt-1 accent-accent"
                    />
                    <span>
                      <span className="block text-sm font-semibold text-ink">
                        Cash on delivery
                      </span>
                      <span className="mt-1 block text-xs text-muted">
                        Pay when your order arrives.
                      </span>
                    </span>
                  </label>
                </div>
              </fieldset>
            </div>

            <CartSummary
              subtotal={summary.subtotal}
              shipping={summary.shipping}
              total={summary.total}
            >
              {submitError && (
                <p className="mb-3 rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
                  {submitError}
                </p>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="hw-btn-primary w-full"
              >
                {submitting ? "Placing order..." : "Place COD order"}
              </button>
              <Link
                href="/cart"
                className="mt-3 block text-center text-sm font-semibold text-accent hover:text-accent-deep"
              >
                Return to cart
              </Link>
            </CartSummary>
          </form>
        )}
      </section>
    </main>
  );
}

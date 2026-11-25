"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

import CartLineItem from "@/components/cart/CartLineItem";
import CartSummary from "@/components/cart/CartSummary";
import { formatPrice, getCartSummary } from "@/lib/cart";
import { useStore } from "@/src/context/StoreContext";

interface CheckoutForm {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  payment: "cod" | "upi";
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
  const { cart, ready, clearCart } = useStore();
  const summary = getCartSummary(cart);
  const [form, setForm] = useState<CheckoutForm>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutForm, string>>>({});
  const [order, setOrder] = useState<{
    id: string;
    total: number;
    payment: CheckoutForm["payment"];
  } | null>(null);

  function updateField<Key extends keyof CheckoutForm>(key: Key, value: CheckoutForm[Key]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function placeOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (cart.length === 0) return;

    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    const orderId = `HW${Date.now().toString().slice(-8)}`;
    setOrder({
      id: orderId,
      total: summary.total,
      payment: form.payment,
    });
    clearCart();
  }

  if (order) {
    return (
      <main className="bg-[#FAF8F5]">
        <section className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
          <CheckCircle2 className="mx-auto text-[#9A704D]" size={48} />
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-[#9A704D]">
            Order placed
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#3D2B1F]">
            Thank you for your order
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#75685E]">
            Order <strong className="text-[#3D2B1F]">{order.id}</strong> is confirmed
            for {formatPrice(order.total)}.{" "}
            {order.payment === "cod"
              ? "Pay in cash when the order arrives."
              : "Keep this order number ready for UPI payment on delivery."}
          </p>
          <Link
            href="/products"
            className="mt-8 inline-flex rounded-xl bg-[#3D2B1F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#9A704D]"
          >
            Continue shopping
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="bg-[#FAF8F5]">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A704D]">
          Secure checkout
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-[#3D2B1F]">Checkout</h1>

        {!ready ? (
          <p className="mt-8 text-sm text-[#75685E]">Loading checkout...</p>
        ) : cart.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-[#D8C7B7] bg-white px-6 py-16 text-center">
            <h2 className="text-xl font-bold text-[#3D2B1F]">Nothing to check out</h2>
            <p className="mt-2 text-sm text-[#75685E]">
              Your cart is empty. Add a product before placing an order.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex rounded-xl bg-[#3D2B1F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#9A704D]"
            >
              Browse products
            </Link>
          </div>
        ) : (
          <form
            onSubmit={placeOrder}
            noValidate
            className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]"
          >
            <div className="space-y-6">
              <div className="space-y-4">
                {cart.map((item) => (
                  <CartLineItem key={item.product.id} item={item} />
                ))}
              </div>

              <fieldset className="rounded-2xl border border-[#E9DED2] bg-white p-5">
                <legend className="px-1 text-lg font-bold text-[#3D2B1F]">
                  Delivery details
                </legend>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Full name"
                    value={form.fullName}
                    error={errors.fullName}
                    onChange={(value) => updateField("fullName", value)}
                    autoComplete="name"
                  />
                  <Field
                    label="Email"
                    type="email"
                    value={form.email}
                    error={errors.email}
                    onChange={(value) => updateField("email", value)}
                    autoComplete="email"
                  />
                  <Field
                    label="Mobile number"
                    value={form.phone}
                    error={errors.phone}
                    onChange={(value) => updateField("phone", value)}
                    autoComplete="tel"
                    inputMode="numeric"
                  />
                  <label className="block text-sm">
                    <span className="font-medium text-[#3D2B1F]">State</span>
                    <select
                      value={form.state}
                      onChange={(event) => updateField("state", event.target.value)}
                      className="mt-2 h-12 w-full rounded-xl border border-[#E9DED2] bg-white px-4 text-sm text-[#3D2B1F] outline-none focus:border-[#9A704D]"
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
                    onChange={(value) => updateField("city", value)}
                    autoComplete="address-level2"
                  />
                  <Field
                    label="PIN code"
                    value={form.pincode}
                    error={errors.pincode}
                    onChange={(value) => updateField("pincode", value)}
                    autoComplete="postal-code"
                    inputMode="numeric"
                  />
                  <label className="block text-sm sm:col-span-2">
                    <span className="font-medium text-[#3D2B1F]">Address</span>
                    <textarea
                      value={form.address}
                      onChange={(event) => updateField("address", event.target.value)}
                      rows={3}
                      autoComplete="street-address"
                      className="mt-2 w-full rounded-xl border border-[#E9DED2] px-4 py-3 text-sm text-[#3D2B1F] outline-none focus:border-[#9A704D]"
                    />
                    {errors.address && (
                      <span className="mt-1 block text-xs text-red-600">{errors.address}</span>
                    )}
                  </label>
                </div>
              </fieldset>

              <fieldset className="rounded-2xl border border-[#E9DED2] bg-white p-5">
                <legend className="px-1 text-lg font-bold text-[#3D2B1F]">
                  Payment
                </legend>
                <div className="mt-4 space-y-3">
                  <PaymentOption
                    checked={form.payment === "cod"}
                    label="Cash on delivery"
                    detail="Pay when your order arrives."
                    onSelect={() => updateField("payment", "cod")}
                  />
                  <PaymentOption
                    checked={form.payment === "upi"}
                    label="UPI on delivery"
                    detail="Pay with UPI when the order is handed over."
                    onSelect={() => updateField("payment", "upi")}
                  />
                </div>
              </fieldset>
            </div>

            <CartSummary
              subtotal={summary.subtotal}
              shipping={summary.shipping}
              total={summary.total}
            >
              <button
                type="submit"
                className="w-full rounded-xl bg-[#3D2B1F] py-3 text-sm font-semibold text-white transition hover:bg-[#9A704D]"
              >
                Place order
              </button>
              <Link
                href="/cart"
                className="mt-3 block text-center text-sm font-semibold text-[#9A704D] hover:text-[#3D2B1F]"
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

function Field({
  label,
  value,
  error,
  onChange,
  type = "text",
  autoComplete,
  inputMode,
}: {
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
  inputMode?: "numeric" | "text";
}) {
  return (
    <label className="block text-sm">
      <span className="font-medium text-[#3D2B1F]">{label}</span>
      <input
        type={type}
        value={value}
        autoComplete={autoComplete}
        inputMode={inputMode}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 h-12 w-full rounded-xl border border-[#E9DED2] px-4 text-sm text-[#3D2B1F] outline-none focus:border-[#9A704D]"
      />
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}

function PaymentOption({
  checked,
  label,
  detail,
  onSelect,
}: {
  checked: boolean;
  label: string;
  detail: string;
  onSelect: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#E9DED2] px-4 py-3">
      <input
        type="radio"
        name="payment"
        checked={checked}
        onChange={onSelect}
        className="mt-1 accent-[#3D2B1F]"
      />
      <span>
        <span className="block text-sm font-semibold text-[#3D2B1F]">{label}</span>
        <span className="mt-1 block text-xs text-[#75685E]">{detail}</span>
      </span>
    </label>
  );
}

import type { ReactNode } from "react";

import { formatPrice, FREE_SHIPPING_AT } from "@/lib/cart";

interface CartSummaryProps {
  subtotal: number;
  shipping: number;
  total: number;
  children?: ReactNode;
}

export default function CartSummary({
  subtotal,
  shipping,
  total,
  children,
}: CartSummaryProps) {
  const remaining = Math.max(FREE_SHIPPING_AT - subtotal, 0);

  return (
    <aside className="h-fit rounded-2xl border border-[#E9DED2] bg-white p-5 lg:sticky lg:top-24">
      <h2 className="text-lg font-bold text-[#3D2B1F]">Order Summary</h2>

      <dl className="mt-5 space-y-3 text-sm">
        <div className="flex items-center justify-between text-[#75685E]">
          <dt>Subtotal</dt>
          <dd className="font-medium text-[#3D2B1F]">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex items-center justify-between text-[#75685E]">
          <dt>Shipping</dt>
          <dd className="font-medium text-[#3D2B1F]">
            {shipping === 0 ? "Free" : formatPrice(shipping)}
          </dd>
        </div>
        <div className="flex items-center justify-between border-t border-[#E9DED2] pt-3 text-base font-bold text-[#3D2B1F]">
          <dt>Total</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
      </dl>

      {remaining > 0 && (
        <p className="mt-4 text-xs leading-5 text-[#75685E]">
          Add {formatPrice(remaining)} more for free shipping.
        </p>
      )}

      {children && <div className="mt-5">{children}</div>}
    </aside>
  );
}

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
    <aside className="hw-card h-fit p-5 lg:sticky lg:top-24">
      <h2 className="font-display text-lg font-semibold text-ink">
        Order Summary
      </h2>

      <dl className="mt-5 space-y-3 text-sm">
        <div className="flex items-center justify-between text-muted">
          <dt>Subtotal</dt>
          <dd className="font-medium text-ink">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex items-center justify-between text-muted">
          <dt>Shipping</dt>
          <dd className="font-medium text-ink">
            {shipping === 0 ? "Free" : formatPrice(shipping)}
          </dd>
        </div>
        <div className="flex items-center justify-between border-t border-line pt-3 text-base font-bold text-ink">
          <dt>Total</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
      </dl>

      {remaining > 0 && (
        <p className="mt-4 text-xs leading-5 text-muted">
          Add {formatPrice(remaining)} more for free shipping.
        </p>
      )}

      {children && <div className="mt-5">{children}</div>}
    </aside>
  );
}

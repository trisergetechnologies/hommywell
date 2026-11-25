import type { CartItem } from "@/src/context/StoreContext";

export const FREE_SHIPPING_AT = 999;
export const SHIPPING_FEE = 49;

export function formatPrice(value: number) {
  return `₹${value.toLocaleString("en-IN")}`;
}

export function getCartSummary(cart: CartItem[]) {
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const shipping =
    subtotal === 0 || subtotal >= FREE_SHIPPING_AT ? 0 : SHIPPING_FEE;

  return {
    itemCount,
    subtotal,
    shipping,
    total: subtotal + shipping,
  };
}

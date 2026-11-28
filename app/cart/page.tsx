import type { Metadata } from "next";

import CartPage from "@/components/cart/CartPage";

export const metadata: Metadata = {
  title: "Cart | Hommywell",
  description: "Review the products in your Hommywell cart.",
};

export default function Page() {
  return <CartPage />;
}

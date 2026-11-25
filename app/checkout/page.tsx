import type { Metadata } from "next";

import CheckoutPage from "@/components/checkout/CheckoutPage";

export const metadata: Metadata = {
  title: "Checkout | Homywell",
  description: "Enter delivery details and place your Homywell order.",
};

export default function Page() {
  return <CheckoutPage />;
}

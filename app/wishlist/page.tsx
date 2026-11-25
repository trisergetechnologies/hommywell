import type { Metadata } from "next";

import WishlistPage from "@/components/wishlist/WishlistPage";

export const metadata: Metadata = {
  title: "Wishlist | Homywell",
  description: "Products you saved at Homywell.",
};

export default function Page() {
  return <WishlistPage />;
}

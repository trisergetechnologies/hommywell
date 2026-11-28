import type { Metadata } from "next";

import WishlistPage from "@/components/wishlist/WishlistPage";

export const metadata: Metadata = {
  title: "Wishlist | Hommywell",
  description: "Products you saved at Hommywell.",
};

export default function Page() {
  return <WishlistPage />;
}

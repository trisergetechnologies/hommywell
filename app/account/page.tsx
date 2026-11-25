import type { Metadata } from "next";

import AccountPage from "@/components/account/AccountPage";

export const metadata: Metadata = {
  title: "Account | Homywell",
  description: "Sign in or create your Homywell account.",
};

export default function Page() {
  return <AccountPage />;
}

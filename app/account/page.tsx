import type { Metadata } from "next";

import AccountPage from "@/components/account/AccountPage";

export const metadata: Metadata = {
  title: "Account | Hommywell",
  description: "Sign in or create your Hommywell account.",
};

export default function Page() {
  return <AccountPage />;
}

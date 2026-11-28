import { Suspense, type ReactNode } from "react";

import AdminShell from "@/components/admin/AdminShell";
import { AdminAuthProvider } from "@/src/context/AdminAuthContext";

export const metadata = {
  title: "Admin | Hommywell",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <AdminAuthProvider>
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-ink text-sm text-white/70">
            Loading admin…
          </div>
        }
      >
        <AdminShell>{children}</AdminShell>
      </Suspense>
    </AdminAuthProvider>
  );
}

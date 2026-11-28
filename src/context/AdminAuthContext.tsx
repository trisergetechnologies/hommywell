"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { ApiError, fetchMe, logoutCustomer } from "@/lib/api";
import { adminLogin } from "@/lib/api/admin";
import type { ApiAuthUser } from "@/lib/api/types";

type AdminAuthContextType = {
  user: ApiAuthUser | null;
  ready: boolean;
  busy: boolean;
  login: (input: { email: string; password: string }) => Promise<void>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
};

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(
  undefined,
);

function isStaff(user: ApiAuthUser | null) {
  if (!user) return false;
  const roles = user.roles?.length ? user.roles : [user.role].filter(Boolean);
  return roles.includes("admin") || roles.includes("seller");
}

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<ApiAuthUser | null>(null);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const me = await fetchMe();
      if (!isStaff(me)) {
        setUser(null);
        return;
      }
      setUser(me);
    } catch {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      await refresh();
      if (!cancelled) setReady(true);
    })();
    return () => {
      cancelled = true;
    };
  }, [refresh]);

  const login = async (input: { email: string; password: string }) => {
    setBusy(true);
    try {
      const data = await adminLogin(input);
      if (!isStaff(data.user)) {
        throw new ApiError("This account is not an admin/seller");
      }
      setUser(data.user);
    } finally {
      setBusy(false);
    }
  };

  const logout = async () => {
    setBusy(true);
    try {
      await logoutCustomer();
    } catch {
      // clear local anyway
    } finally {
      setUser(null);
      setBusy(false);
    }
  };

  return (
    <AdminAuthContext.Provider
      value={{ user, ready, busy, login, logout, refresh }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error("useAdminAuth must be used within AdminAuthProvider");
  return ctx;
}

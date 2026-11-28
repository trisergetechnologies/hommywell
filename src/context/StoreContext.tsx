"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { Product } from "@/data/products";
import {
  addToServerCart,
  addToWishlist,
  ApiError,
  clearServerCart,
  fetchCart,
  fetchMe,
  fetchWishlist,
  loginCustomer,
  logoutCustomer,
  registerCustomer,
  removeFromServerCart,
  removeFromWishlist,
} from "@/lib/api";

interface CartItem {
  product: Product;
  quantity: number;
}

export interface StoreUser {
  name: string;
  email: string;
}

interface StoreContextType {
  cart: CartItem[];
  wishlist: string[];
  user: StoreUser | null;
  ready: boolean;
  authBusy: boolean;
  addToCart: (product: Product) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  toggleWishlist: (productId: string) => Promise<void>;
  login: (input: { email: string; password: string }) => Promise<void>;
  register: (input: {
    name: string;
    email: string;
    password: string;
    phone?: string;
  }) => Promise<void>;
  logout: () => Promise<void>;
  refreshOrdersHint: number;
}

export type { CartItem };

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const CART_KEY = "hommywell-cart";
const WISHLIST_KEY = "hommywell-wishlist";

function readGuestCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    localStorage.removeItem(CART_KEY);
    return [];
  }
}

function readGuestWishlist(): string[] {
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown[]) : [];
    return parsed.map(String);
  } catch {
    localStorage.removeItem(WISHLIST_KEY);
    return [];
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [user, setUser] = useState<StoreUser | null>(null);
  const [ready, setReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [refreshOrdersHint, setRefreshOrdersHint] = useState(0);

  const persistGuestCart = useCallback((next: CartItem[]) => {
    localStorage.setItem(CART_KEY, JSON.stringify(next));
  }, []);

  const persistGuestWishlist = useCallback((next: string[]) => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(next));
  }, []);

  const syncServerCart = useCallback(async () => {
    const { items } = await fetchCart();
    setCart(items);
  }, []);

  const syncServerWishlist = useCallback(async () => {
    const items = await fetchWishlist();
    setWishlist(items.map((p) => p.id));
  }, []);

  const mergeGuestIntoServer = useCallback(async () => {
    const guestCart = readGuestCart();
    const guestWishlist = readGuestWishlist();

    for (const line of guestCart) {
      await addToServerCart({
        productId: line.product.id,
        quantity: line.quantity,
      });
    }

    for (const productId of guestWishlist) {
      try {
        await addToWishlist(productId);
      } catch {
        // ignore duplicates / missing products
      }
    }

    localStorage.removeItem(CART_KEY);
    localStorage.removeItem(WISHLIST_KEY);
    await syncServerCart();
    await syncServerWishlist();
  }, [syncServerCart, syncServerWishlist]);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const me = await fetchMe();
        if (cancelled) return;
        setUser({ name: me.name, email: me.email });
        await mergeGuestIntoServer();
      } catch {
        if (cancelled) return;
        setUser(null);
        setCart(readGuestCart());
        setWishlist(readGuestWishlist());
      } finally {
        if (!cancelled) setReady(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [mergeGuestIntoServer]);

  useEffect(() => {
    if (!ready || user) return;
    persistGuestCart(cart);
  }, [cart, ready, user, persistGuestCart]);

  useEffect(() => {
    if (!ready || user) return;
    persistGuestWishlist(wishlist);
  }, [wishlist, ready, user, persistGuestWishlist]);

  const addToCart = async (product: Product) => {
    if (user) {
      const items = await addToServerCart({
        productId: product.id,
        quantity: 1,
      });
      setCart(items);
      return;
    }

    setCart((current) => {
      const existing = current.find((item) => item.product.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...current, { product, quantity: 1 }];
    });
  };

  const updateQuantity = async (productId: string, quantity: number) => {
    if (quantity < 1) {
      await removeFromCart(productId);
      return;
    }

    if (user) {
      const items = await addToServerCart({
        productId,
        quantity,
        setQuantity: true,
      });
      setCart(items);
      return;
    }

    setCart((current) =>
      current.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item,
      ),
    );
  };

  const removeFromCart = async (productId: string) => {
    if (user) {
      const items = await removeFromServerCart(productId);
      setCart(items);
      return;
    }

    setCart((current) =>
      current.filter((item) => item.product.id !== productId),
    );
  };

  const clearCart = async () => {
    if (user) {
      await clearServerCart();
    } else {
      localStorage.removeItem(CART_KEY);
    }
    setCart([]);
    setRefreshOrdersHint((n) => n + 1);
  };

  const toggleWishlist = async (productId: string) => {
    if (user) {
      const exists = wishlist.includes(productId);
      if (exists) {
        await removeFromWishlist(productId);
        setWishlist((current) => current.filter((id) => id !== productId));
      } else {
        await addToWishlist(productId);
        setWishlist((current) => [...current, productId]);
      }
      return;
    }

    setWishlist((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId],
    );
  };

  const login = async (input: { email: string; password: string }) => {
    setAuthBusy(true);
    try {
      const data = await loginCustomer(input);
      setUser({ name: data.user.name, email: data.user.email });
      try {
        await mergeGuestIntoServer();
      } catch {
        // Auth succeeded; cart sync can retry later
      }
    } catch (error) {
      throw error instanceof ApiError
        ? error
        : new ApiError("Login failed");
    } finally {
      setAuthBusy(false);
    }
  };

  const register = async (input: {
    name: string;
    email: string;
    password: string;
    phone?: string;
  }) => {
    setAuthBusy(true);
    try {
      const data = await registerCustomer(input);
      setUser({ name: data.user.name, email: data.user.email });
      try {
        await mergeGuestIntoServer();
      } catch {
        // Auth succeeded; cart sync can retry later
      }
    } catch (error) {
      throw error instanceof ApiError
        ? error
        : new ApiError("Registration failed");
    } finally {
      setAuthBusy(false);
    }
  };

  const logout = async () => {
    setAuthBusy(true);
    try {
      await logoutCustomer();
    } catch {
      // still clear local session
    } finally {
      setUser(null);
      setCart([]);
      setWishlist([]);
      localStorage.removeItem(CART_KEY);
      localStorage.removeItem(WISHLIST_KEY);
      setAuthBusy(false);
    }
  };

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        user,
        ready,
        authBusy,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        login,
        register,
        logout,
        refreshOrdersHint,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);

  if (!context) {
    throw new Error("useStore must be used inside StoreProvider");
  }

  return context;
}

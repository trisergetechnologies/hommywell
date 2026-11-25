"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { Product } from "@/data/products";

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
  wishlist: number[];
  user: StoreUser | null;
  ready: boolean;
  addToCart: (product: Product) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: number) => void;
  login: (user: StoreUser) => void;
  logout: () => void;
}

export type { CartItem };

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [user, setUser] = useState<StoreUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("homywell-cart");
      const savedWishlist = localStorage.getItem("homywell-wishlist");
      const savedUser = localStorage.getItem("homywell-user");

      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
      if (savedUser) setUser(JSON.parse(savedUser));
    } catch {
      localStorage.removeItem("homywell-cart");
      localStorage.removeItem("homywell-wishlist");
      localStorage.removeItem("homywell-user");
    }

    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;

    localStorage.setItem("homywell-cart", JSON.stringify(cart));
    localStorage.setItem("homywell-wishlist", JSON.stringify(wishlist));

    if (user) {
      localStorage.setItem("homywell-user", JSON.stringify(user));
    } else {
      localStorage.removeItem("homywell-user");
    }
  }, [cart, wishlist, user, ready]);

  const addToCart = (product: Product) => {
    setCart((current) => {
      const existing = current.find((item) => item.product.id === product.id);

      if (existing) {
        return current.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId: number, quantity: number) => {
    setCart((current) => {
      if (quantity < 1) {
        return current.filter((item) => item.product.id !== productId);
      }

      return current.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      );
    });
  };

  const removeFromCart = (productId: number) => {
    setCart((current) =>
      current.filter((item) => item.product.id !== productId)
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId: number) => {
    setWishlist((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId]
    );
  };

  const login = (nextUser: StoreUser) => {
    setUser(nextUser);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        user,
        ready,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        login,
        logout,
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

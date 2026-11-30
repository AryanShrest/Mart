"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { products, type Product } from "@/data/catalog";

export type CartLine = {
  product: Product;
  quantity: number;
};

type CartContextValue = {
  items: CartLine[];
  ready: boolean;
  count: number;
  subtotal: number;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const storageKey = "mart-cart";

function readStoredCart(): CartLine[] {
  try {
    const stored = window.localStorage.getItem(storageKey);
    if (!stored) return [];

    const parsed: unknown = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];

    return parsed.flatMap((entry) => {
      if (!entry || typeof entry !== "object") return [];

      const { productId, quantity } = entry as Record<string, unknown>;
      const product = products.find((item) => item.id === productId);
      if (
        !product ||
        typeof quantity !== "number" ||
        !Number.isFinite(quantity)
      ) {
        return [];
      }

      return [
        {
          product,
          quantity: Math.min(99, Math.max(1, Math.floor(quantity))),
        },
      ];
    });
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [hydratedItems, setHydratedItems] = useState<CartLine[] | null>(null);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setHydratedItems(readStoredCart());
    }, 0);

    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (hydratedItems === null) return;

    window.localStorage.setItem(
      storageKey,
      JSON.stringify(
        hydratedItems.map((item) => ({
          productId: item.product.id,
          quantity: item.quantity,
        })),
      ),
    );
  }, [hydratedItems]);

  const value = useMemo<CartContextValue>(() => {
    const items = hydratedItems ?? [];
    const ready = hydratedItems !== null;

    return {
      items,
      ready,
      count: items.reduce((total, item) => total + item.quantity, 0),
      subtotal: items.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0,
      ),
      addItem: (product, quantity = 1) => {
        const amount = Math.min(99, Math.max(1, Math.floor(quantity)));
        setHydratedItems((current) => {
          const cartItems = current ?? [];
          const existing = cartItems.find(
            (item) => item.product.id === product.id,
          );
          if (!existing) return [...cartItems, { product, quantity: amount }];

          return cartItems.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: Math.min(99, item.quantity + amount) }
              : item,
          );
        });
      },
      removeItem: (productId) => {
        setHydratedItems((current) =>
          (current ?? []).filter((item) => item.product.id !== productId),
        );
      },
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          setHydratedItems((current) =>
            (current ?? []).filter((item) => item.product.id !== productId),
          );
          return;
        }

        setHydratedItems((current) =>
          (current ?? []).map((item) =>
            item.product.id === productId
              ? { ...item, quantity: Math.min(99, Math.floor(quantity)) }
              : item,
          ),
        );
      },
      clearCart: () => setHydratedItems([]),
    };
  }, [hydratedItems]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider.");
  }
  return context;
}

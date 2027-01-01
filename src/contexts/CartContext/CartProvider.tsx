import { useEffect, useState } from "react";
import type { Product } from "../../interfaces/product";
import { CartContext } from "./CartContext";

interface CartProviderProps {
  children: React.ReactNode;
}

export interface ProductCart extends Product {
  quantity: number;
}

const localStorageKey = "@TechStation:cart";

function isCartItem(item: unknown): item is ProductCart {
  if (typeof item !== "object" || item === null) return false;

  const candidate = item as Partial<ProductCart>;

  return (
    typeof candidate.id === "number" &&
    typeof candidate.name === "string" &&
    typeof candidate.price === "number" &&
    typeof candidate.quantity === "number" &&
    candidate.quantity > 0 &&
    Array.isArray(candidate.images)
  );
}

function readStoredCart(): ProductCart[] {
  try {
    const stored = localStorage.getItem(localStorageKey);
    const parsed: unknown = stored ? JSON.parse(stored) : [];

    return Array.isArray(parsed) ? parsed.filter(isCartItem) : [];
  } catch {
    return [];
  }
}

export const CartProvider = ({ children }: CartProviderProps) => {
  const [cart, setCart] = useState<ProductCart[]>(readStoredCart);

  useEffect(() => {
    try {
      localStorage.setItem(localStorageKey, JSON.stringify(cart));
    } catch {
      return;
    }
  }, [cart]);

  function changeQuantity(productId: number, delta: number): void {
    setCart((current) =>
      current.map((item) => {
        if (item.id !== productId) return item;

        const maxQuantity = item.stock > 0 ? item.stock : item.quantity;
        const quantity = Math.min(Math.max(item.quantity + delta, 1), maxQuantity);

        return { ...item, quantity };
      }),
    );
  }

  function addToCart(product: Product): void {
    setCart((current) => {
      const alreadyInCart = current.some((item) => item.id === product.id);

      if (!alreadyInCart) return [...current, { ...product, quantity: 1 }];

      return current.map((item) =>
        item.id === product.id
          ? { ...item, quantity: Math.min(item.quantity + 1, Math.max(product.stock, item.quantity)) }
          : item,
      );
    });
  }

  function clearCart(): void {
    setCart([]);
  }

  function removeFromCart(productId: number): void {
    setCart((current) => current.filter((item) => item.id !== productId));
  }

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        totalItems,
        subtotal,
        addToCart,
        clearCart,
        removeFromCart,
        incrementInCart: (product) => changeQuantity(product.id, 1),
        decrementInCart: (product) => changeQuantity(product.id, -1),
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

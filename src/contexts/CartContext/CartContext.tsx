import { createContext } from "react";
import type { ProductCart } from "./CartProvider";
import type { Product } from "../../interfaces/product";

interface CartContextType {
  cart: ProductCart[];
  totalItems: number;
  subtotal: number;
  addToCart: (product: Product) => void;
  clearCart: () => void;
  removeFromCart: (productId: number) => void;
  incrementInCart: (product: ProductCart) => void;
  decrementInCart: (product: ProductCart) => void;
}

export const CartContext = createContext({} as CartContextType);

import { Link } from "@tanstack/react-router";
import type { Product } from "../../interfaces/product";
import { MdAddShoppingCart, MdCheck } from "react-icons/md";
import { CartContext } from "../../contexts/CartContext/CartContext";
import { useContext, useEffect, useState } from "react";
import { formatCurrency } from "../../utils/format-currency";
import { ProductImage } from "../ProductImage";

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useContext(CartContext);
  const [justAdded, setJustAdded] = useState(false);

  const isOutOfStock = product.stock <= 0;

  useEffect(() => {
    if (!justAdded) return;

    const timeout = window.setTimeout(() => setJustAdded(false), 1800);

    return () => window.clearTimeout(timeout);
  }, [justAdded]);

  const handleAddToCart = () => {
    addToCart(product);
    setJustAdded(true);
  };

  return (
    <article className="bg-white rounded-2xl shadow-md h-full flex flex-col overflow-hidden transition-shadow duration-200 hover:shadow-lg focus-within:shadow-lg">
      <Link
        to="/products/$productId"
        params={{ productId: String(product.id) }}
        className="block bg-surface"
        aria-label={`Ver detalhes de ${product.name}`}
      >
        <div className="aspect-4/3 p-4 flex items-center justify-center">
          <ProductImage
            className="w-full h-full object-contain rounded-lg"
            src={product.images?.[0]}
            alt={product.name}
          />
        </div>
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-lg font-medium min-h-14">
          <Link
            to="/products/$productId"
            params={{ productId: String(product.id) }}
            className="hover:text-primary transition-colors"
          >
            {product.name}
          </Link>
        </h3>

        {product.colors?.[0] && <p className="mb-2 text-sm text-text-secondary">{product.colors.join(" · ")}</p>}

        <div className="flex items-center justify-between gap-3 mt-auto">
          <div>
            <p className="font-bold text-lg">{formatCurrency(product.price)}</p>
            {isOutOfStock && <p className="text-sm text-error">Indisponível</p>}
          </div>

          <button
            type="button"
            className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${justAdded ? "bg-success text-white" : "bg-surface hover:bg-primary hover:text-white"}`}
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            aria-label={justAdded ? `${product.name} adicionado ao carrinho` : `Adicionar ${product.name} ao carrinho`}
          >
            {justAdded ? (
              <MdCheck className="h-6 w-6" aria-hidden="true" />
            ) : (
              <MdAddShoppingCart className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>

        <span className="sr-only" aria-live="polite">
          {justAdded ? `${product.name} adicionado ao carrinho` : ""}
        </span>
      </div>
    </article>
  );
};

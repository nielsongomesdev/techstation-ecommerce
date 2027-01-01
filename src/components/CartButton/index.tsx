import IconCart from "@/assets/images/icon-cart.png";
import { useContext } from "react";
import { CartContext } from "../../contexts/CartContext/CartContext";

interface CardButtonProps {
  onClick?: () => void;
}

export const CartButton = ({ onClick }: CardButtonProps) => {
  const { totalItems } = useContext(CartContext);

  const label =
    totalItems === 0
      ? "Abrir carrinho, vazio"
      : `Abrir carrinho, ${totalItems} ${totalItems === 1 ? "item" : "itens"}`;

  return (
    <button
      type="button"
      className="relative cursor-pointer flex items-center justify-center w-11 h-11 rounded-full hover:bg-surface transition-colors"
      onClick={onClick}
      aria-label={label}
      aria-haspopup="dialog"
    >
      <img src={IconCart} alt="" aria-hidden="true" className="block w-5 h-5 object-contain" />
      {totalItems > 0 && (
        <span
          aria-hidden="true"
          className="absolute top-0 right-0 bg-error text-white rounded-full min-w-5 h-5 px-1 flex items-center justify-center text-xs font-medium"
        >
          {totalItems > 99 ? "99+" : totalItems}
        </span>
      )}
    </button>
  );
};

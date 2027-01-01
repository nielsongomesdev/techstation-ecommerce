import { useContext, useState } from "react";
import { Link } from "@tanstack/react-router";
import { IoMdClose } from "react-icons/io";
import { MdAdd, MdCheckCircleOutline, MdDeleteOutline, MdRemove } from "react-icons/md";
import { CartContext } from "../../contexts/CartContext/CartContext";
import { useDialogBehavior } from "../../hooks/useDialogBehavior";
import { formatCurrency } from "../../utils/format-currency";
import { ProductImage } from "../ProductImage";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const quantityButtonClassName =
  "flex h-9 w-9 items-center justify-center cursor-pointer hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40";

export const CartDrawer = ({ isOpen, onClose }: CartDrawerProps) => {
  const { cart, totalItems, subtotal, clearCart, removeFromCart, incrementInCart, decrementInCart } =
    useContext(CartContext);
  const [orderSimulated, setOrderSimulated] = useState(false);

  const handleClose = () => {
    setOrderSimulated(false);
    onClose();
  };

  const drawerRef = useDialogBehavior<HTMLDivElement>(isOpen, handleClose);

  const handleCheckout = () => {
    clearCart();
    setOrderSimulated(true);
  };

  return (
    <div
      className={`${isOpen ? "bg-black/70 visible" : "bg-transparent invisible"} text-text fixed inset-0 z-50 transition-all duration-300 ease-in-out`}
      onClick={handleClose}
    >
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        tabIndex={-1}
        className={`${isOpen ? "translate-x-0" : "translate-x-full"} absolute top-0 right-0 bottom-0 bg-white flex flex-col transition-transform duration-300 ease-out w-full max-w-md outline-none`}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between px-5 py-4 border-b border-surface-alt">
          <h2 id="cart-title" className="text-2xl font-bold">
            Carrinho ({totalItems})
          </h2>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full cursor-pointer hover:bg-surface"
            onClick={handleClose}
            aria-label="Fechar carrinho"
          >
            <IoMdClose className="text-2xl" aria-hidden="true" />
          </button>
        </header>

        {orderSimulated ? (
          <div role="status" className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <MdCheckCircleOutline className="h-14 w-14 text-success" aria-hidden="true" />
            <p className="text-xl font-medium">Pedido simulado com sucesso!</p>
            <p className="text-text-secondary">
              Esta loja é uma demonstração: nenhum pagamento foi processado e o carrinho foi esvaziado.
            </p>
            <button type="button" className="btn btn-dark" onClick={handleClose}>
              Continuar navegando
            </button>
          </div>
        ) : cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-xl font-medium">Seu carrinho está vazio</p>
            <p className="text-text-secondary">Adicione produtos para vê-los aqui.</p>
            <Link to="/products" className="btn btn-dark" onClick={handleClose}>
              Ver produtos
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
              {cart.map((product) => (
                <li key={product.id} className="flex gap-4 border-b border-surface-alt pb-4 last:border-b-0">
                  <div className="w-24 h-24 bg-surface rounded-md p-2 flex items-center justify-center shrink-0">
                    <ProductImage
                      src={product.images?.[0]}
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="flex flex-1 flex-col items-start gap-2 min-w-0">
                    <div className="flex w-full items-start justify-between gap-2">
                      <p className="text-sm font-medium">{product.name}</p>
                      <button
                        type="button"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full cursor-pointer text-text-secondary hover:bg-surface hover:text-error"
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remover ${product.name} do carrinho`}
                      >
                        <MdDeleteOutline className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </div>

                    <p>
                      <span className="font-bold">{formatCurrency(product.price * product.quantity)}</span>
                      {product.quantity > 1 && (
                        <span className="ml-2 text-sm text-text-secondary">
                          {formatCurrency(product.price)} cada
                        </span>
                      )}
                    </p>

                    <div className="flex items-center rounded-md border border-border">
                      <button
                        type="button"
                        className={quantityButtonClassName}
                        onClick={() => decrementInCart(product)}
                        disabled={product.quantity <= 1}
                        aria-label={`Diminuir quantidade de ${product.name}`}
                      >
                        <MdRemove aria-hidden="true" />
                      </button>
                      <span className="min-w-9 text-center" aria-live="polite">
                        <span className="sr-only">Quantidade: </span>
                        {product.quantity}
                      </span>
                      <button
                        type="button"
                        className={quantityButtonClassName}
                        onClick={() => incrementInCart(product)}
                        disabled={product.stock > 0 && product.quantity >= product.stock}
                        aria-label={`Aumentar quantidade de ${product.name}`}
                      >
                        <MdAdd aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="border-t border-surface-alt p-4 flex flex-col gap-3">
              <p className="flex items-center justify-between text-lg">
                <span>Subtotal</span>
                <span className="font-bold">{formatCurrency(subtotal)}</span>
              </p>
              <p className="text-sm text-text-secondary">Frete calculado na página do produto.</p>
              <button type="button" className="btn btn-dark w-full py-4" onClick={handleCheckout}>
                Fechar pedido
              </button>
              <button
                type="button"
                className="min-h-11 cursor-pointer text-sm text-text-secondary underline hover:text-error"
                onClick={clearCart}
              >
                Esvaziar carrinho
              </button>
            </footer>
          </>
        )}
      </div>
    </div>
  );
};

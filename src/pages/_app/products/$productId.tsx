import { createFileRoute, Link, useLoaderData } from "@tanstack/react-router";
import { formatCurrency } from "../../../utils/format-currency";
import { CartContext } from "../../../contexts/CartContext/CartContext";
import { useContext, useEffect, useState } from "react";
import { CEPForm } from "../../../components/CEPForm";
import { ProductImage } from "../../../components/ProductImage";
import { StatusMessage } from "../../../components/StatusMessage";
import { getProductDetailById } from "../../../services/productService";

const PIX_DISCOUNT = 0.1;
const INSTALLMENTS = 6;

export const Route = createFileRoute("/_app/products/$productId")({
  loader: async ({ params }) => {
    const product = await getProductDetailById(params.productId);
    return { product };
  },
  component: RouteComponent,
  head: ({ loaderData }) => ({
    meta: [{ title: `${loaderData?.product.name ?? "Produto"} - TechStation` }],
  }),
  pendingComponent: () => (
    <section className="container pt-44 md:pt-54 pb-10 md:px-10 min-h-[80vh] flex justify-center" role="status">
      <p className="text-text-secondary">Carregando produto...</p>
    </section>
  ),
  errorComponent: ({ reset }) => (
    <section className="container pt-44 md:pt-54 pb-10 md:px-10 min-h-[80vh] flex items-center">
      <StatusMessage
        role="alert"
        title="Não foi possível carregar o produto"
        description="O servidor pode estar iniciando e levar alguns segundos para responder. Tente novamente em instantes."
        actionLabel="Tentar novamente"
        onAction={reset}
      />
    </section>
  ),
  notFoundComponent: () => (
    <section className="container pt-44 md:pt-54 pb-10 md:px-10 min-h-[80vh] flex items-center">
      <StatusMessage
        title="Produto não encontrado"
        description="O produto que você está procurando não existe ou foi removido."
      >
        <Link to="/products" className="text-primary underline hover:text-accent-hover">
          Voltar para produtos
        </Link>
      </StatusMessage>
    </section>
  ),
});

function RouteComponent() {
  const { addToCart } = useContext(CartContext);
  const { product } = useLoaderData({ from: Route.id });
  const [justAdded, setJustAdded] = useState(false);

  const colors = product.colors ?? [];
  const isOutOfStock = product.stock <= 0;
  const discountPrice = product.price * (1 - PIX_DISCOUNT);
  const installmentPrice = product.price / INSTALLMENTS;

  useEffect(() => {
    if (!justAdded) return;

    const timeout = window.setTimeout(() => setJustAdded(false), 2500);

    return () => window.clearTimeout(timeout);
  }, [justAdded]);

  const handleAddToCart = () => {
    addToCart(product);
    setJustAdded(true);
  };

  return (
    <section className="container mb-10 pt-44 md:pt-54 pb-10 md:px-10">
      <nav aria-label="Você está em" className="text-sm mb-10 text-text-secondary">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link to="/" className="hover:text-primary">
              Início
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link to="/products" className="hover:text-primary">
              Produtos
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-text">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="flex flex-col md:flex-row justify-center items-start gap-10">
        <ProductImage
          src={product.images?.[0]}
          alt={product.name}
          loading="eager"
          className="w-full md:w-125 max-w-full md:max-w-125 aspect-4/3 object-contain bg-white rounded-2xl self-start p-4"
        />

        <div className="w-full md:w-auto md:max-w-125 md:pl-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">{product.name}</h1>

          {colors.length > 0 && (
            <p className="mb-3 text-text-secondary">
              {colors.length > 1 ? "Cores disponíveis" : "Cor"}: {colors.join(", ")}
            </p>
          )}

          <p className="text-sm text-text-tertiary">
            <span className="sr-only">Preço original: </span>
            <span className="line-through">{formatCurrency(product.price)}</span>
          </p>

          <p className="text-3xl font-bold mb-1">{formatCurrency(discountPrice)} no PIX</p>

          <p className="text-sm text-text-secondary">
            Você economiza <span className="font-semibold">{PIX_DISCOUNT * 100}%</span>
          </p>

          <p className="mb-2">
            ou <span className="font-semibold">{INSTALLMENTS}x</span> de{" "}
            <span className="font-semibold">{formatCurrency(installmentPrice)}</span> sem juros
          </p>

          <p className={`text-sm font-medium ${isOutOfStock ? "text-error" : "text-success"}`}>
            {isOutOfStock ? "Produto indisponível no momento" : "Em estoque"}
          </p>

          <p className="my-5 leading-relaxed">{product.description}</p>

          <div className="mb-6">
            <CEPForm />
          </div>

          <button
            type="button"
            className="btn btn-dark w-full p-5"
            onClick={handleAddToCart}
            disabled={isOutOfStock}
          >
            {isOutOfStock ? "Indisponível" : justAdded ? "Adicionado ao carrinho" : "Adicionar ao carrinho"}
          </button>

          <p aria-live="polite" className="mt-3 min-h-6 text-sm text-success">
            {justAdded ? "Produto adicionado. Abra o carrinho no topo da página para finalizar." : ""}
          </p>
        </div>
      </div>
    </section>
  );
}

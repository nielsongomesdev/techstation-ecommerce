import { Link } from "@tanstack/react-router";
import { useProductFeed } from "../../hooks/useProductFeed";
import { ProductList } from "../ProductList";
import { StatusMessage } from "../StatusMessage";

interface ProductFeedProps {
  categorySlug?: string;
  emptyMessage: string;
}

const SKELETON_CARDS = 6;

const ProductFeedSkeleton = () => (
  <div
    className="grid w-full gap-4 grid-cols-[repeat(auto-fill,minmax(260px,1fr))] md:grid-cols-[repeat(auto-fill,minmax(300px,1fr))] xl:grid-cols-3 mb-10"
    role="status"
    aria-busy="true"
    aria-label="Carregando produtos"
  >
    {Array.from({ length: SKELETON_CARDS }, (_, index) => (
      <div key={index} className="bg-white rounded-2xl shadow-md overflow-hidden animate-pulse">
        <div className="aspect-4/3 bg-surface-alt" />
        <div className="p-4 flex flex-col gap-3">
          <div className="h-5 w-3/4 rounded bg-surface-alt" />
          <div className="h-4 w-1/3 rounded bg-surface-alt" />
          <div className="h-6 w-1/2 rounded bg-surface-alt" />
        </div>
      </div>
    ))}
  </div>
);

export const ProductFeed = ({ categorySlug, emptyMessage }: ProductFeedProps) => {
  const { products, status, hasMore, isLoadingMore, loadMoreFailed, loadMore, retry } =
    useProductFeed(categorySlug);

  if (status === "loading") {
    return <ProductFeedSkeleton />;
  }

  if (status === "error") {
    return (
      <StatusMessage
        role="alert"
        title="Não foi possível carregar os produtos"
        description="O servidor pode estar iniciando e levar alguns segundos para responder. Tente novamente em instantes."
        actionLabel="Tentar novamente"
        onAction={retry}
      />
    );
  }

  if (products.length === 0) {
    return (
      <StatusMessage title={emptyMessage}>
        {categorySlug && (
          <Link to="/products" className="text-primary underline hover:text-accent-hover">
            Ver todos os produtos
          </Link>
        )}
      </StatusMessage>
    );
  }

  return (
    <div className="w-full">
      <ProductList products={products} />

      {loadMoreFailed && (
        <p role="alert" className="mb-4 text-center text-error">
          Não foi possível carregar mais produtos. Tente novamente.
        </p>
      )}

      {hasMore && (
        <div className="flex w-full justify-center">
          <button type="button" className="btn btn-dark rounded-xl px-7" onClick={loadMore} disabled={isLoadingMore}>
            {isLoadingMore ? "Carregando..." : "Carregar mais"}
          </button>
        </div>
      )}
    </div>
  );
};

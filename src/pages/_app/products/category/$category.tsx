import { createFileRoute, Link, useLoaderData } from "@tanstack/react-router";
import { ProductFeed } from "../../../../components/ProductFeed";
import { StatusMessage } from "../../../../components/StatusMessage";
import { getCategoryBySlug } from "../../../../services/categoryService";

export const Route = createFileRoute("/_app/products/category/$category")({
  loader: async ({ params }) => {
    const category = await getCategoryBySlug(params.category);
    return { category };
  },
  component: RouteComponent,
  head: ({ loaderData }) => ({
    meta: [{ title: `${loaderData?.category.name ?? "Categoria"} - TechStation` }],
  }),
  pendingComponent: () => (
    <section className="container pt-44 md:pt-54 pb-10 md:px-10 min-h-[80vh] flex justify-center" role="status">
      <p className="text-text-secondary">Carregando categoria...</p>
    </section>
  ),
  errorComponent: ({ reset }) => (
    <section className="container pt-44 md:pt-54 pb-10 md:px-10 min-h-[80vh] flex items-center">
      <StatusMessage
        role="alert"
        title="Não foi possível carregar a categoria"
        description="O servidor pode estar iniciando e levar alguns segundos para responder. Tente novamente em instantes."
        actionLabel="Tentar novamente"
        onAction={reset}
      />
    </section>
  ),
  notFoundComponent: () => (
    <section className="container pt-44 md:pt-54 pb-10 md:px-10 min-h-[80vh] flex items-center">
      <StatusMessage title="Categoria não encontrada" description="A categoria que você procura não existe ou foi removida.">
        <Link to="/products" className="text-primary underline hover:text-accent-hover">
          Ver todos os produtos
        </Link>
      </StatusMessage>
    </section>
  ),
});

function RouteComponent() {
  const { category } = useLoaderData({ from: Route.id });

  return (
    <section className="container pt-44 md:pt-54 pb-10 md:px-10 mb-10 min-h-[80vh]">
      <nav aria-label="Você está em" className="text-sm mb-6 text-text-secondary">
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
            {category.name}
          </li>
        </ol>
      </nav>

      <h1 className="text-3xl text-center mb-3">{category.name}</h1>

      <p className="text-center mb-10 p-4 text-text-secondary">
        {category.description ?? "Equipamentos de alta performance para elevar o nível do seu setup."}
      </p>

      <ProductFeed
        key={category.slug}
        categorySlug={category.slug}
        emptyMessage="Nenhum produto encontrado para esta categoria."
      />
    </section>
  );
}

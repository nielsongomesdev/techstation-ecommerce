import { createFileRoute } from "@tanstack/react-router";
import { ProductFeed } from "../../../components/ProductFeed";

export const Route = createFileRoute("/_app/products/")({
  component: RouteComponent,
  head: () => ({
    meta: [{ title: "Produtos - TechStation" }],
  }),
});

function RouteComponent() {
  return (
    <section className="container pt-44 md:pt-54 pb-10 md:px-10 mb-10 min-h-[80vh]">
      <h1 className="text-3xl text-center mb-3">Todos os produtos</h1>

      <p className="text-center mb-10 p-4 text-text-secondary">
        Equipamentos de alta performance para elevar o nível do seu setup.
      </p>

      <ProductFeed emptyMessage="Nenhum produto disponível no momento." />
    </section>
  );
}

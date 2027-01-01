import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "../../components/Hero";
import { Categories } from "../../components/Categories";
import { Gallery } from "../../components/Gallery";

export const Route = createFileRoute("/_app/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="py-6">
      <Hero />

      <h2 className="sr-only">Categorias</h2>
      <Categories />

      <h2 className="sr-only">Galeria</h2>
      <Gallery />
    </div>
  );
}

import { HeadContent, Link, Outlet, createRootRoute } from "@tanstack/react-router";
import { StatusMessage } from "../components/StatusMessage";

export const Route = createRootRoute({
  component: RootComponent,
  head: () => ({
    meta: [{ title: "TechStation" }],
  }),
  notFoundComponent: () => (
    <main className="min-h-screen flex items-center p-5">
      <StatusMessage title="Página não encontrada" description="O endereço acessado não existe ou foi movido.">
        <Link to="/" className="text-primary underline hover:text-accent-hover">
          Voltar para o início
        </Link>
      </StatusMessage>
    </main>
  ),
  errorComponent: ({ reset }) => (
    <main className="min-h-screen flex items-center p-5">
      <StatusMessage
        role="alert"
        title="Algo deu errado"
        description="Ocorreu um erro inesperado ao carregar esta página."
        actionLabel="Tentar novamente"
        onAction={reset}
      />
    </main>
  ),
});

function RootComponent() {
  return (
    <>
      <HeadContent />
      <Outlet />
    </>
  );
}

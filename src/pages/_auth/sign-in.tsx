import { createFileRoute, Link } from "@tanstack/react-router";
import { LoginForm } from "../../components/LoginForm";
import { Logo } from "../../components/Logo";
import { Separator } from "../../components/Separator";
import { GoogleAuthButton } from "../../components/GoogleAuthButton";

export const Route = createFileRoute("/_auth/sign-in")({
  component: RouteComponent,
  head: () => ({
    meta: [{ title: "Entrar - TechStation" }],
  }),
});

function RouteComponent() {
  return (
    <main className="bg-surface min-h-screen w-full flex justify-center items-center p-5">
      <div className="w-full max-w-112.5 bg-white rounded-2xl p-6 sm:p-10 shadow-md flex flex-col">
        <Logo />

        <h1 className="font-bold text-2xl mt-6 mb-1">Entrar</h1>

        <p className="mb-5 text-text-secondary">Escolha como você gostaria de fazer login.</p>

        <GoogleAuthButton />

        <Separator />

        <LoginForm />

        <p className="mt-6 text-center text-sm text-text-secondary">
          Ainda não possui conta?{" "}
          <Link to="/sign-up" className="text-primary font-medium hover:underline">
            Cadastre-se
          </Link>
        </p>
      </div>
    </main>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { RegisterForm } from "../../components/RegisterForm";
import { Logo } from "../../components/Logo";
import { Separator } from "../../components/Separator";
import { GoogleAuthButton } from "../../components/GoogleAuthButton";

export const Route = createFileRoute("/_auth/sign-up")({
  component: RouteComponent,
  head: () => ({
    meta: [{ title: "Criar conta - TechStation" }],
  }),
});

function RouteComponent() {
  return (
    <main className="bg-surface min-h-screen w-full flex justify-center items-center p-5">
      <div className="w-full max-w-130 bg-white rounded-2xl p-6 sm:p-10 shadow-md flex flex-col">
        <Logo />

        <h1 className="font-bold text-2xl mt-6 mb-1">Criar conta</h1>

        <p className="mb-5 text-text-secondary">Preencha seus dados para comprar na TechStation.</p>

        <RegisterForm />

        <Separator />

        <GoogleAuthButton />

        <p className="mt-6 text-center text-sm text-text-secondary">
          Já tem uma conta?{" "}
          <Link to="/sign-in" className="text-primary font-medium hover:underline">
            Entrar
          </Link>
        </p>
      </div>
    </main>
  );
}

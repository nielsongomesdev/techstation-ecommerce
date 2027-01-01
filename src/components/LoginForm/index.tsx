import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useAuth } from "../../contexts/AuthContext/AuthContext";
import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { FormField } from "../FormField";

const signInFormSchema = z.object({
  email: z.email("Informe um e-mail válido"),
  password: z.string().min(1, "Informe sua senha"),
});

type SignInFormData = z.infer<typeof signInFormSchema>;

export const LoginForm = () => {
  const [error, setError] = useState<string | null>(null);

  const { signIn } = useAuth();

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormData>({
    resolver: zodResolver(signInFormSchema),
  });

  const onSubmit = async (data: SignInFormData) => {
    setError(null);

    try {
      await signIn(data);
      navigate({ to: "/" });
    } catch (error) {
      setError(error instanceof Error ? error.message : "Erro desconhecido ao fazer login");
    }
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
      <FormField
        label="E-mail"
        type="email"
        autoComplete="email"
        inputMode="email"
        error={errors.email?.message}
        {...register("email")}
      />

      <FormField
        label="Senha"
        type="password"
        autoComplete="current-password"
        error={errors.password?.message}
        {...register("password")}
      />

      {error && (
        <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-error text-center">
          {error}
        </p>
      )}

      <button type="submit" disabled={isSubmitting} className="btn btn-brand w-full">
        {isSubmitting ? "Entrando..." : "Entrar"}
      </button>
    </form>
  );
};

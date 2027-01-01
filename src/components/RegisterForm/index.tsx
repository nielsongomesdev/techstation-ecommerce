import { useNavigate } from "@tanstack/react-router";
import { useAuth } from "../../contexts/AuthContext/AuthContext";
import { useRegisterForm, type RegisterFormData } from "./register-form.schema";
import { useState } from "react";
import { FormField } from "../FormField";
import { maskCPF, maskPhone } from "../../utils/input-masks";

const onlyDigits = (value: string) => value.replace(/\D/g, "");

export const RegisterForm = () => {
  const [error, setError] = useState<string | null>(null);

  const { register, errors, isSubmitting, handleSubmit } = useRegisterForm();

  const { signUp } = useAuth();

  const navigate = useNavigate();

  async function handleRegisterUser(data: RegisterFormData) {
    setError(null);

    try {
      await signUp({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        password: data.password,
        cpf: onlyDigits(data.cpf),
        phone: onlyDigits(data.phone),
        birthDate: data.birthDate || undefined,
      });
      navigate({ to: "/" });
    } catch (error) {
      setError(error instanceof Error ? error.message : "Erro ao registrar usuário");
    }
  }

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit(handleRegisterUser)} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          label="Nome"
          type="text"
          autoComplete="given-name"
          error={errors.firstName?.message}
          {...register("firstName")}
        />

        <FormField
          label="Sobrenome"
          type="text"
          autoComplete="family-name"
          error={errors.lastName?.message}
          {...register("lastName")}
        />
      </div>

      <FormField
        label="E-mail"
        type="email"
        autoComplete="email"
        inputMode="email"
        error={errors.email?.message}
        {...register("email")}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          label="CPF"
          type="text"
          inputMode="numeric"
          placeholder="000.000.000-00"
          error={errors.cpf?.message}
          {...register("cpf", {
            onChange: (event) => {
              event.target.value = maskCPF(event.target.value);
            },
          })}
        />

        <FormField
          label="Telefone"
          type="tel"
          autoComplete="tel-national"
          inputMode="tel"
          placeholder="(00) 00000-0000"
          error={errors.phone?.message}
          {...register("phone", {
            onChange: (event) => {
              event.target.value = maskPhone(event.target.value);
            },
          })}
        />
      </div>

      <FormField
        label="Data de nascimento"
        type="date"
        autoComplete="bday"
        optional
        error={errors.birthDate?.message}
        {...register("birthDate")}
      />

      <FormField
        label="Senha"
        type="password"
        autoComplete="new-password"
        hint="Use pelo menos 8 caracteres."
        error={errors.password?.message}
        {...register("password")}
      />

      <FormField
        label="Confirmar senha"
        type="password"
        autoComplete="new-password"
        error={errors.confirmPassword?.message}
        {...register("confirmPassword")}
      />

      {error && (
        <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-error text-center">
          {error}
        </p>
      )}

      <button type="submit" disabled={isSubmitting} className="btn btn-brand w-full">
        {isSubmitting ? "Criando conta..." : "Criar conta"}
      </button>
    </form>
  );
};

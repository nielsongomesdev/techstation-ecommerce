import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { isValidCPF } from "../../utils/cpf-validator";

const onlyDigits = (value: string) => value.replace(/\D/g, "");

const isPastDate = (value: string) => {
  const date = Date.parse(value);

  return !Number.isNaN(date) && date < Date.now();
};

export const registerUserFormSchema = z
  .object({
    firstName: z.string().trim().min(1, "Informe seu nome"),
    lastName: z.string().trim().min(1, "Informe seu sobrenome"),

    email: z.email("Informe um e-mail válido"),

    password: z
      .string()
      .min(8, "A senha deve ter pelo menos 8 caracteres")
      .max(72, "A senha deve ter no máximo 72 caracteres"),

    confirmPassword: z.string().min(1, "Confirme sua senha"),

    cpf: z.string().min(1, "Informe seu CPF").refine(isValidCPF, "CPF inválido"),

    birthDate: z
      .string()
      .refine((value) => value === "" || isPastDate(value), "Data de nascimento inválida"),

    phone: z
      .string()
      .min(1, "Informe seu telefone")
      .refine((value) => [10, 11].includes(onlyDigits(value).length), "Telefone inválido. Use DDD + número"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não coincidem",
    path: ["confirmPassword"],
  });

export type RegisterFormData = z.infer<typeof registerUserFormSchema>;

export const useRegisterForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerUserFormSchema),
    mode: "onBlur",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      cpf: "",
      birthDate: "",
      phone: "",
    },
  });

  return {
    handleSubmit,
    register,
    errors,
    isSubmitting,
  };
};

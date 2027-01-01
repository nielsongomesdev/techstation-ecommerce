import { useId, useState } from "react";
import { useCEPForm } from "./cep-form.schema";
import type { Address } from "../../interfaces/address";
import { formatCurrency } from "../../utils/format-currency";
import { maskCEP } from "../../utils/input-masks";

const SHIPPING_BY_REGION: Record<string, number> = {
  Norte: 39.9,
  Nordeste: 29.9,
  "Centro-Oeste": 24.9,
  Sudeste: 14.9,
  Sul: 19.9,
};

export const CEPForm = () => {
  const { register, handleSubmit, errors, isSubmitting } = useCEPForm();
  const [address, setAddress] = useState<Address | null>(null);
  const [addressError, setAddressError] = useState<string | null>(null);
  const inputId = useId();
  const errorId = `${inputId}-error`;

  const onSubmit = async ({ cep }: { cep: string }) => {
    setAddressError(null);
    setAddress(null);

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

      if (!response.ok) {
        throw new Error("Falha na consulta do CEP");
      }

      const data = await response.json();

      if (data.erro) {
        setAddressError("CEP não encontrado.");
        return;
      }

      const shippingCost = SHIPPING_BY_REGION[data.regiao];

      if (shippingCost === undefined) {
        setAddressError("Região não suportada para entrega.");
        return;
      }

      setAddress({ ...data, shippingCost });
    } catch {
      setAddressError("Ocorreu um erro ao buscar o CEP. Tente novamente mais tarde.");
    }
  };

  const fieldError = errors.cep?.message ? String(errors.cep.message) : null;

  return (
    <>
      <form className="flex flex-col gap-1" onSubmit={handleSubmit(onSubmit)} noValidate>
        <label htmlFor={inputId} className="text-sm font-medium text-text-secondary">
          Calcular frete e entrega
        </label>

        <div className="flex gap-3">
          <input
            id={inputId}
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder="00000-000"
            className="field-input flex-1"
            aria-invalid={fieldError ? true : undefined}
            aria-describedby={fieldError ? errorId : undefined}
            {...register("cep", {
              onChange: (event) => {
                event.target.value = maskCEP(event.target.value);
              },
            })}
          />

          <button type="submit" className="btn btn-dark" disabled={isSubmitting}>
            {isSubmitting ? "Calculando..." : "Calcular"}
          </button>
        </div>

        {fieldError && (
          <p id={errorId} role="alert" className="text-error text-sm">
            {fieldError}
          </p>
        )}
      </form>

      <div aria-live="polite">
        {addressError && <p className="mt-3 text-error text-sm">{addressError}</p>}

        {address && (
          <dl className="mt-3 rounded-md bg-white p-4 text-sm grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
            <dt className="font-medium">Destino:</dt>
            <dd>
              {address.localidade} - {address.uf}
            </dd>
            <dt className="font-medium">Região:</dt>
            <dd>{address.regiao}</dd>
            <dt className="font-medium">Frete:</dt>
            <dd className="font-bold">{formatCurrency(address.shippingCost)}</dd>
          </dl>
        )}
      </div>
    </>
  );
};

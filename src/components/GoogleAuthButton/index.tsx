import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext/AuthContext";
import { useNavigate } from "@tanstack/react-router";
import { GoogleLogin, type CredentialResponse } from "@react-oauth/google";

export const GoogleAuthButton = () => {
  const [googleError, setGoogleError] = useState<string | null>(null);

  const { signInWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleGoogleSuccess = async (credentialResponse: CredentialResponse): Promise<void> => {
    const credential = credentialResponse.credential;

    if (!credential) {
      setGoogleError("Credencial do Google não encontrada. Tente novamente.");
      return;
    }

    setGoogleError(null);

    try {
      await signInWithGoogle(credential);
      navigate({ to: "/" });
    } catch (error) {
      setGoogleError(error instanceof Error ? error.message : "Erro ao fazer login com Google. Tente novamente.");
    }
  };

  const handleGoogleError = (): void => {
    setGoogleError("Erro ao autenticar com o Google. Tente novamente.");
  };

  return (
    <div className="flex flex-col items-center w-full">
      <div className="w-full flex justify-center">
        <GoogleLogin onSuccess={handleGoogleSuccess} onError={handleGoogleError} />
      </div>

      {googleError && (
        <p role="alert" className="mt-3.5 text-sm text-error text-center">
          {googleError}
        </p>
      )}
    </div>
  );
};

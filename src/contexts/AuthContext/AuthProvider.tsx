import { useEffect, useState } from "react";
import { AuthContext, type Credentials, type RegisterInput, type User } from "./AuthContext";
import { apiRequest } from "../../services/http";

interface AuthProviderProps {
  children: React.ReactNode;
}

type UserResponse = { user?: User } & Partial<User>;

const jsonHeaders = { "Content-Type": "application/json" };

function extractUser(response: UserResponse): User | null {
  if (response.user) return response.user;

  return typeof response.id === "number" && typeof response.email === "string" ? (response as User) : null;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    apiRequest<UserResponse>("/auth/profile", { credentials: "include" })
      .then((response) => {
        if (isActive) setUser(extractUser(response));
      })
      .catch(() => {
        if (isActive) setUser(null);
      })
      .finally(() => {
        if (isActive) setIsLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, []);

  async function authenticate(path: string, payload: unknown): Promise<void> {
    const response = await apiRequest<UserResponse>(path, {
      method: "POST",
      credentials: "include",
      headers: jsonHeaders,
      body: JSON.stringify(payload),
    });

    const authenticatedUser = extractUser(response);

    if (!authenticatedUser) {
      throw new Error("Não foi possível concluir a autenticação. Tente novamente.");
    }

    setUser(authenticatedUser);
  }

  const signIn = (credentials: Credentials) => authenticate("/auth/login", credentials);

  const signUp = (data: RegisterInput) => authenticate("/auth/register", data);

  const signInWithGoogle = (credential: string) => authenticate("/auth/google", { credential });

  async function signOut(): Promise<void> {
    try {
      await apiRequest("/auth/signout", { method: "POST", credentials: "include" });
    } finally {
      setUser(null);
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: user !== null,
        isLoading,
        signIn,
        signUp,
        signOut,
        signInWithGoogle,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

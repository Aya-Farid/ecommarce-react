"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { logoutAction } from "@/features/auth/actions/logout.action";
import type { SignupUser } from "@/features/auth/types";

interface AuthContextValue {
  user: SignupUser | null;
  setUser: (user: SignupUser | null) => void;
  logout: () => Promise<void>;
  isLoggingOut: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({
  children,
  initialUser,
}: {
  children: ReactNode;
  initialUser: SignupUser | null;
}) {
  const [user, setUser] = useState(initialUser);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const router = useRouter();

  async function logout() {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    try {
      await logoutAction();
      setUser(null);
      router.replace("/");
      router.refresh();
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <AuthContext.Provider value={{ user, setUser, logout, isLoggingOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}

"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AuthContext, { AuthContextValue } from "@/context/AuthContext";
import type { Session, AuthenticateUserDTO } from "@/types/auth";
import {
  loginUser,
  logoutUser,
  signupUser,
  getCurrentSession,
} from "@/lib/auth";

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  // Start as undefined — means "not yet checked"
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const router = useRouter();

  useEffect(() => {
    // runs only on client after hydration 
    try {
      const stored = getCurrentSession();
      setSession(stored ?? null);
    } catch {
      setSession(null);
    }
  }, []);

  const signup = useCallback(
    (dto: AuthenticateUserDTO) => {
      const newSession = signupUser(dto);
      setSession(newSession);
      router.replace("/dashboard");
    },
    [router]
  );

  const login = useCallback(
    (dto: AuthenticateUserDTO) => {
      const newSession = loginUser(dto);
      setSession(newSession);
      router.replace("/dashboard");
    },
    [router]
  );

  const logout = useCallback(() => {
    logoutUser();
    setSession(null);
    router.replace("/login");
  }, [router]);

  const value: AuthContextValue = { session, login, signup, logout };

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
"use client";

import { createContext } from "react";
import { Session, AuthenticateUserDTO } from "@/types/auth";

export type AuthContextValue = {
  session: Session | null | undefined;
  login: (dto: AuthenticateUserDTO) => void;
  signup: (dto: AuthenticateUserDTO) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export default AuthContext;
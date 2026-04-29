import { v4 as uuidv4 } from "uuid";
import { User, Session, AuthenticateUserDTO } from "@/types/auth";
import {
  getStoredUsers,
  setStoredUsers,
  getStoredSession,
  setStoredSession,
  clearStoredSession,
} from "./storage";

export function signupUser(dto: AuthenticateUserDTO): Session {
  const users = getStoredUsers();
  const existing = users.find(
    (u) => u.email.toLowerCase() === dto.email.toLowerCase()
  );

  if (existing) {
    throw new Error("User already exists");
  }

  const newUser: User = {
    id: uuidv4(),
    email: dto.email.toLowerCase().trim(),
    password: dto.password,
    createdAt: new Date().toISOString(),
  };

  setStoredUsers([...users, newUser]);

  const session: Session = { userId: newUser.id, email: newUser.email };
  setStoredSession(session);
  return session;
}

export function loginUser(dto: AuthenticateUserDTO): Session {
  const users = getStoredUsers();
  const user = users.find(
    (u) =>
      u.email.toLowerCase() === dto.email.toLowerCase() &&
      u.password === dto.password
  );

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const session: Session = { userId: user.id, email: user.email };
  setStoredSession(session);
  return session;
}

export function logoutUser(): void {
  clearStoredSession();
}

export function getCurrentSession(): Session | null {
  return getStoredSession();
}
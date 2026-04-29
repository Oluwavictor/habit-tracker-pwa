import { describe, it, expect, beforeEach } from "vitest";
import { signupUser, loginUser, logoutUser, getCurrentSession } from "@/lib/auth";
import { getStoredUsers, getStoredSession, setStoredUsers } from "@/lib/storage";
import type { User } from "@/types/auth";

describe("auth", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe("signupUser", () => {
    it("creates a new user in localStorage", () => {
      signupUser({ email: "test@example.com", password: "password123" });
      const users = getStoredUsers();
      expect(users).toHaveLength(1);
      expect(users[0].email).toBe("test@example.com");
    });

    it("creates and stores a session after signup", () => {
      signupUser({ email: "test@example.com", password: "password123" });
      const session = getStoredSession();
      expect(session).not.toBeNull();
      expect(session?.email).toBe("test@example.com");
    });

    it("normalizes email to lowercase on signup", () => {
      signupUser({ email: "TEST@EXAMPLE.COM", password: "password123" });
      const users = getStoredUsers();
      expect(users[0].email).toBe("test@example.com");
    });

    it("throws User already exists for duplicate email", () => {
      signupUser({ email: "dupe@example.com", password: "password123" });
      expect(() =>
        signupUser({ email: "dupe@example.com", password: "other123" })
      ).toThrow("User already exists");
    });

    it("throws for duplicate email regardless of case", () => {
      signupUser({ email: "dupe@example.com", password: "password123" });
      expect(() =>
        signupUser({ email: "DUPE@EXAMPLE.COM", password: "other123" })
      ).toThrow("User already exists");
    });
  });

  describe("loginUser", () => {
    beforeEach(() => {
      const users: User[] = [
        {
          id: "user-1",
          email: "login@example.com",
          password: "correctpass",
          createdAt: new Date().toISOString(),
        },
      ];
      setStoredUsers(users);
    });

    it("returns a session for valid credentials", () => {
      const session = loginUser({
        email: "login@example.com",
        password: "correctpass",
      });
      expect(session.userId).toBe("user-1");
      expect(session.email).toBe("login@example.com");
    });

    it("stores session in localStorage on successful login", () => {
      loginUser({ email: "login@example.com", password: "correctpass" });
      const session = getStoredSession();
      expect(session).not.toBeNull();
      expect(session?.userId).toBe("user-1");
    });

    it("throws Invalid email or password for wrong password", () => {
      expect(() =>
        loginUser({ email: "login@example.com", password: "wrongpass" })
      ).toThrow("Invalid email or password");
    });

    it("throws Invalid email or password for unknown email", () => {
      expect(() =>
        loginUser({ email: "nobody@example.com", password: "correctpass" })
      ).toThrow("Invalid email or password");
    });

    it("is case insensitive for email on login", () => {
      const session = loginUser({
        email: "LOGIN@EXAMPLE.COM",
        password: "correctpass",
      });
      expect(session.userId).toBe("user-1");
    });
  });

  describe("logoutUser", () => {
    it("clears the session from localStorage", () => {
      signupUser({ email: "logout@example.com", password: "password123" });
      expect(getStoredSession()).not.toBeNull();
      logoutUser();
      expect(getStoredSession()).toBeNull();
    });
  });

  describe("getCurrentSession", () => {
    it("returns null when no session exists", () => {
      expect(getCurrentSession()).toBeNull();
    });

    it("returns the current session when one exists", () => {
      signupUser({ email: "session@example.com", password: "password123" });
      const session = getCurrentSession();
      expect(session).not.toBeNull();
      expect(session?.email).toBe("session@example.com");
    });
  });
});
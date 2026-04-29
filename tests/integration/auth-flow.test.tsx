import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";
import LoginForm from "@/components/auth/LoginForm";
import SignupForm from "@/components/auth/SignupForm";
import AuthContext, { AuthContextValue } from "@/context/AuthContext";
import { signupUser, loginUser } from "@/lib/auth";
import { getStoredSession, setStoredUsers } from "@/lib/storage";

const mockReplace = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: mockReplace }),
}));

const renderWithAuth = (
  ui: React.ReactElement,
  contextValue: Partial<AuthContextValue>
) => {
  const defaultValue: AuthContextValue = {
    session: null,
    login: vi.fn(),
    signup: vi.fn(),
    logout: vi.fn(),
    ...contextValue,
  };
  return render(
    <AuthContext.Provider value={defaultValue}>{ui}</AuthContext.Provider>
  );
};

describe("auth flow", () => {
  beforeEach(() => {
    localStorage.clear();
    mockReplace.mockClear();
  });

  it("submits the signup form and creates a session", async () => {
    const user = userEvent.setup();
    const mockSignup = vi.fn();

    renderWithAuth(<SignupForm />, { signup: mockSignup, session: null });

    await user.type(
      screen.getByTestId("auth-signup-email"),
      "test@example.com"
    );
    await user.type(
      screen.getByTestId("auth-signup-password"),
      "Password123!"
    );
    await user.click(screen.getByTestId("auth-signup-submit"));

    expect(mockSignup).toHaveBeenCalledWith({
      email: "test@example.com",
      password: "Password123!",
    });

    // Also verify auth lib stores session correctly
    signupUser({ email: "direct@example.com", password: "Password123!" });
    const session = getStoredSession();
    expect(session).not.toBeNull();
    expect(session?.email).toBe("direct@example.com");
  });

  it("shows an error for duplicate signup email", async () => {
    const user = userEvent.setup();

    // Pre-seed user in localStorage
    setStoredUsers([
      {
        id: "existing-user",
        email: "taken@example.com",
        password: "Password123!",
        createdAt: new Date().toISOString(),
      },
    ]);

    // Mock signup to throw the duplicate error
    const mockSignup = vi.fn().mockImplementation(() => {
      throw new Error("User already exists");
    });

    renderWithAuth(<SignupForm />, { signup: mockSignup, session: null });

    await user.type(
      screen.getByTestId("auth-signup-email"),
      "taken@example.com"
    );
    // Must use a strong password to pass client-side validation
    await user.type(
      screen.getByTestId("auth-signup-password"),
      "Password123!"
    );
    await user.click(screen.getByTestId("auth-signup-submit"));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(
        "User already exists"
      );
    });
  });

  it("submits the login form and stores the active session", async () => {
    const user = userEvent.setup();

    setStoredUsers([
      {
        id: "user-123",
        email: "existing@example.com",
        password: "Password123!",
        createdAt: new Date().toISOString(),
      },
    ]);

    const mockLogin = vi.fn();
    renderWithAuth(<LoginForm />, { login: mockLogin, session: null });

    await user.type(
      screen.getByTestId("auth-login-email"),
      "existing@example.com"
    );
    await user.type(
      screen.getByTestId("auth-login-password"),
      "Password123!"
    );
    await user.click(screen.getByTestId("auth-login-submit"));

    expect(mockLogin).toHaveBeenCalledWith({
      email: "existing@example.com",
      password: "Password123!",
    });

    // Verify the auth lib directly stores session
    loginUser({ email: "existing@example.com", password: "Password123!" });
    const session = getStoredSession();
    expect(session).not.toBeNull();
    expect(session?.userId).toBe("user-123");
  });

  it("shows an error for invalid login credentials", async () => {
    const user = userEvent.setup();

    const mockLogin = vi.fn().mockImplementation(() => {
      throw new Error("Invalid email or password");
    });

    renderWithAuth(<LoginForm />, { login: mockLogin, session: null });

    await user.type(
      screen.getByTestId("auth-login-email"),
      "nobody@example.com"
    );
    await user.type(
      screen.getByTestId("auth-login-password"),
      "wrongpassword"
    );
    await user.click(screen.getByTestId("auth-login-submit"));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(
        "Invalid email or password"
      );
    });
  });
});
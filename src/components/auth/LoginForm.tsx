"use client";

import { FormEvent, useState } from "react";
import { HiArrowRight, HiEye, HiEyeSlash } from "react-icons/hi2";
import ErrorDisplay from "../ui/ErrorDisplay";
import useAuth from "@/hooks/useAuth";
import type { AuthenticateUserDTO } from "@/types/auth";

const LoginForm = () => {
  const { login } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const dto: AuthenticateUserDTO = {
      email: (formData.get("email") as string) ?? "",
      password: (formData.get("password") as string) ?? "",
    };

    //  check fields are not empty
    if (!dto.email.trim()) {
      setError("Email address is required");
      return;
    }
    if (!dto.password) {
      setError("Password is required");
      return;
    }

    try {
      setError(null);
      setLoading(true);
      login(dto);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unexpected error occurred"
      );
      setLoading(false);
    }
  };

  return (
    <form
      data-testid="login-form"
      onSubmit={handleSubmit}
      className="flex flex-col gap-5"
      noValidate
    >
      {/* Email */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="login-email"
          className="text-sm font-semibold"
          style={{ color: "var(--color-ink)" }}
        >
          Email address
        </label>
        <input
          id="login-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          data-testid="auth-login-email"
          className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition-all"
          style={{
            backgroundColor: "var(--color-paper-soft)",
            borderColor: "var(--color-ink-hairline)",
            color: "var(--color-ink)",
          }}
          onFocus={(e) =>
            (e.target.style.borderColor = "var(--color-primary)")
          }
          onBlur={(e) =>
            (e.target.style.borderColor = "var(--color-ink-hairline)")
          }
        />
      </div>

      {/* Password */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="login-password"
          className="text-sm font-semibold"
          style={{ color: "var(--color-ink)" }}
        >
          Password
        </label>
        <div className="relative">
          <input
            id="login-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter your password"
            data-testid="auth-login-password"
            className="w-full rounded-xl border px-4 py-3 pr-12 text-sm outline-none transition-all"
            style={{
              backgroundColor: "var(--color-paper-soft)",
              borderColor: "var(--color-ink-hairline)",
              color: "var(--color-ink)",
            }}
            onFocus={(e) =>
              (e.target.style.borderColor = "var(--color-primary)")
            }
            onBlur={(e) =>
              (e.target.style.borderColor = "var(--color-ink-hairline)")
            }
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 transition-colors"
            style={{ color: "var(--color-ink-soft)" }}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <HiEyeSlash className="h-5 w-5" aria-hidden="true" />
            ) : (
              <HiEye className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <ErrorDisplay error={error} />

      <button
        type="submit"
        data-testid="auth-login-submit"
        disabled={loading}
        className="group flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-50"
        style={{
          background: "linear-gradient(135deg, #4f46e5, #6366f1)",
          boxShadow: "0 4px 16px rgba(79,70,229,0.35)",
        }}
      >
        {loading ? "Signing in..." : "Sign in to your account"}
        {!loading && (
          <HiArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        )}
      </button>
    </form>
  );
};

export default LoginForm;
"use client";

import { FormEvent, useState } from "react";
import {
  HiArrowRight,
  HiEye,
  HiEyeSlash,
  HiCheckCircle,
} from "react-icons/hi2";
import ErrorDisplay from "../ui/ErrorDisplay";
import useAuth from "@/hooks/useAuth";
import type { AuthenticateUserDTO } from "@/types/auth";

interface PasswordRule {
  label: string;
  test: (password: string) => boolean;
}

const PASSWORD_RULES: PasswordRule[] = [
  { label: "At least 8 characters", test: (p) => p.length >= 8 },
  { label: "One uppercase letter", test: (p) => /[A-Z]/.test(p) },
  { label: "One lowercase letter", test: (p) => /[a-z]/.test(p) },
  { label: "One number", test: (p) => /\d/.test(p) },
  { label: "One special character", test: (p) => /[^A-Za-z0-9]/.test(p) },
];

function getStrength(password: string): number {
  return PASSWORD_RULES.filter((rule) => rule.test(password)).length;
}

const STRENGTH_LABELS = ["", "Very Weak", "Weak", "Fair", "Strong", "Excellent"];
const STRENGTH_COLORS = ["", "#f43f5e", "#f97316", "#f59e0b", "#10b981", "#059669"];

const SignupForm = () => {
  const { signup } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [showRules, setShowRules] = useState(false);

  const strength = getStrength(password);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const dto: AuthenticateUserDTO = {
      email: (formData.get("email") as string) ?? "",
      password,
    };

    // Keep validation aligned to the technical requirement
    if (!dto.email.trim()) {
      setError("Email is required");
      return;
    }

    if (!dto.password) {
      setError("Password is required");
      return;
    }

    try {
      setError(null);
      setLoading(true);
      signup(dto);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unexpected error occurred"
      );
      setLoading(false);
    }
  };

  return (
    <form
      data-testid="signup-form"
      onSubmit={handleSubmit}
      className="flex flex-col gap-5"
      noValidate
    >
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="signup-email"
          className="text-sm font-semibold"
          style={{ color: "var(--color-ink)" }}
        >
          Email address
        </label>
        <input
          id="signup-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          data-testid="auth-signup-email"
          className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition-all"
          style={{
            backgroundColor: "var(--color-paper-soft)",
            borderColor: "var(--color-ink-hairline)",
            color: "var(--color-ink)",
          }}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="signup-password"
          className="text-sm font-semibold"
          style={{ color: "var(--color-ink)" }}
        >
          Password
        </label>

        <div className="relative">
          <input
            id="signup-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Create a password"
            data-testid="auth-signup-password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setShowRules(true);
            }}
            onFocus={() => setShowRules(true)}
            className="w-full rounded-xl border px-4 py-3 pr-12 text-sm outline-none transition-all"
            style={{
              backgroundColor: "var(--color-paper-soft)",
              borderColor: "var(--color-ink-hairline)",
              color: "var(--color-ink)",
            }}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1"
            style={{ color: "var(--color-ink-soft)" }}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <HiEyeSlash className="h-5 w-5" />
            ) : (
              <HiEye className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Advisory only — not blocking */}
        {showRules && password.length > 0 && (
          <div className="anim-fade-up space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex flex-1 gap-1">
                {[1, 2, 3, 4, 5].map((level) => (
                  <div
                    key={level}
                    className="h-1.5 flex-1 rounded-full transition-all duration-300"
                    style={{
                      backgroundColor:
                        strength >= level
                          ? STRENGTH_COLORS[strength]
                          : "var(--color-ink-faint)",
                    }}
                  />
                ))}
              </div>
              <span
                className="text-xs font-semibold"
                style={{ color: STRENGTH_COLORS[strength] }}
              >
                {STRENGTH_LABELS[strength]}
              </span>
            </div>

            <div className="space-y-1.5">
              {PASSWORD_RULES.map((rule) => {
                const passed = rule.test(password);
                return (
                  <div key={rule.label} className="flex items-center gap-2 text-xs">
                    <HiCheckCircle
                      className="h-4 w-4 flex-shrink-0"
                      style={{
                        color: passed
                          ? "var(--color-success)"
                          : "var(--color-ink-faint)",
                      }}
                    />
                    <span
                      style={{
                        color: passed
                          ? "var(--color-success)"
                          : "var(--color-ink-soft)",
                      }}
                    >
                      {rule.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <p
              className="text-xs"
              style={{ color: "var(--color-ink-soft)" }}
            >
              Tip: stronger passwords improve security, but any non-empty password is accepted for this local app.
            </p>
          </div>
        )}
      </div>

      <ErrorDisplay error={error} />

      <button
        type="submit"
        data-testid="auth-signup-submit"
        disabled={loading}
        className="group flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-50"
        style={{
          background: "linear-gradient(135deg, #4f46e5, #6366f1)",
          boxShadow: "0 4px 16px rgba(79,70,229,0.35)",
        }}
      >
        {loading ? "Creating account..." : "Create your account"}
        {!loading && (
          <HiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        )}
      </button>
    </form>
  );
};

export default SignupForm;
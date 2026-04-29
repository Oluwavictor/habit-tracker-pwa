import AuthShell from "@/components/auth/AuthShell";
import LoginForm from "@/components/auth/LoginForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In | Habit Tracker",
  description: "Sign in to your Habit Tracker account.",
};

const LoginPage = () => {
  return (
    <AuthShell
      eyebrow="Returning Hand"
      title="Welcome back to your ledger."
      intro="Sign in to continue the entries you have already begun. The almanac waits patiently."
      switcher={{
        label: "First time keeping a ledger?",
        href: "/signup",
        cta: "Begin a new volume",
      }}
    >
      <LoginForm />
    </AuthShell>
  );
};

export default LoginPage;
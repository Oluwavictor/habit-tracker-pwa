import Link from "next/link";
import { PropsWithChildren } from "react";
import AuthRedirect from "../shared/AuthRedirect";

type Props = PropsWithChildren<{
  eyebrow: string;
  title: string;
  intro: string;
  switcher: { label: string; href: string; cta: string };
}>;

const AuthShell = ({ eyebrow, title, intro, switcher, children }: Props) => {
  return (
    <AuthRedirect>
      <main className="relative flex min-h-screen flex-col lg:flex-row">
        {/* Left panel — hero */}
        <aside
          className="relative hidden flex-col justify-between overflow-hidden p-12 lg:flex lg:w-[45%]"
          style={{
            background:
              "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
          }}
        >
          {/* Background orbs */}
          <div
            className="absolute top-10 right-10 h-64 w-64 rounded-full opacity-20 blur-3xl"
            style={{ background: "#4f46e5" }}
          />
          <div
            className="absolute bottom-10 left-10 h-48 w-48 rounded-full opacity-15 blur-3xl"
            style={{ background: "#f093fb" }}
          />

          {/* Logo */}
          <div className="relative flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold text-white shadow-lg"
              style={{ background: "linear-gradient(135deg, #4f46e5, #818cf8)" }}
            >
              ✦
            </div>
            <span className="text-xl font-bold text-white">Habit Tracker</span>
          </div>

          {/* Hero text */}
          <div className="relative space-y-6">
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-widest"
              style={{
                background: "rgba(79,70,229,0.3)",
                border: "1px solid rgba(129,140,248,0.4)",
                color: "#a5b4fc",
              }}
            >
              ✦ {eyebrow}
            </div>
            <h2 className="text-4xl font-bold leading-tight text-white xl:text-5xl">
              {title}
            </h2>
            <p
              className="text-lg leading-relaxed"
              style={{ color: "rgba(232,232,240,0.65)" }}
            >
              {intro}
            </p>

            {/* Feature list */}
            <div className="space-y-3 pt-4">
              {[
                "Track daily habits with streaks",
                "Visualize your consistency",
                "Build lasting routines",
              ].map((feat) => (
                <div key={feat} className="flex items-center gap-3">
                  <div
                    className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full"
                    style={{ background: "rgba(16,185,129,0.2)" }}
                  >
                    <span style={{ color: "#34d399", fontSize: "12px" }}>^</span>
                  </div>
                  <span
                    className="text-sm font-medium"
                    style={{ color: "rgba(232,232,240,0.8)" }}
                  >
                    {feat}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <p
            className="relative text-xs"
            style={{ color: "rgba(232,232,240,0.3)" }}
          >
            © 2025 Habit Tracker · All rights reserved
          </p>
        </aside>

        {/* Right panel — form */}
        <section
          className="flex flex-1 flex-col px-6 py-10 sm:px-10 sm:py-14 lg:px-16"
          style={{ backgroundColor: "var(--color-paper)" }}
        >
          {/* Mobile logo */}
          <div className="mb-10 flex items-center gap-3 lg:hidden">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl text-base font-bold text-white"
              style={{ background: "linear-gradient(135deg, #4f46e5, #818cf8)" }}
            >
              ~
            </div>
            <span
              className="text-lg font-bold"
              style={{ color: "var(--color-ink)" }}
            >
              Habit Tracker
            </span>
          </div>

          <div className="anim-fade-up mx-auto flex w-full max-w-md flex-1 flex-col justify-center">
            {/* Eyebrow */}
            <div
              className="mb-4 inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-widest"
              style={{
                background: "rgba(79,70,229,0.08)",
                border: "1px solid rgba(79,70,229,0.2)",
                color: "var(--color-primary)",
              }}
            >
              {eyebrow}
            </div>

            <h1
              className="text-3xl font-bold leading-tight sm:text-4xl"
              style={{ color: "var(--color-ink)" }}
            >
              {title}
            </h1>
            <p
              className="mt-3 text-base leading-relaxed"
              style={{ color: "var(--color-ink-soft)" }}
            >
              {intro}
            </p>

            <div
              className="my-8 h-px w-full"
              style={{ background: "var(--color-ink-hairline)" }}
            />

            {children}

            <div className="mt-8 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
              <span
                className="text-sm"
                style={{ color: "var(--color-ink-soft)" }}
              >
                {switcher.label}
              </span>
              <Link
                href={switcher.href}
                className="text-sm font-semibold underline-offset-4 hover:underline transition-colors"
                style={{ color: "var(--color-primary)" }}
              >
                {switcher.cta} -
              </Link>
            </div>
          </div>
        </section>
      </main>
    </AuthRedirect>
  );
};

export default AuthShell;
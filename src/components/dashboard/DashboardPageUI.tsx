"use client";

import { useState } from "react";
import useAuth from "@/hooks/useAuth";
import useHabits from "@/hooks/useHabits";
import { CreateHabitDTO } from "@/types/habit";
import { getDateInLongFormat } from "@/lib/date";
import DashboardHeader from "./DashboardHeader";
import DashboardStats from "./DashboardStats";
import HabitList from "../habits/HabitList";
import EmptyState from "./EmptyState";
import CreateHabitModal from "./CreateHabitModal";
import ConfirmDialog from "../shared/ConfirmDialog";

const GREETINGS = [
  { heading: "Ready to build something great?", sub: "Every habit starts with a single action." },
  { heading: "Your consistency is your superpower.", sub: "Show up today like you did yesterday." },
  { heading: "Small steps, massive results.", sub: "Track your habits and watch the magic happen." },
  { heading: "Champions are made daily.", sub: "What will you accomplish today?" },
  { heading: "Progress over perfection.", sub: "Keep the streak alive — one day at a time." },
];

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

const DashboardPageUI = () => {
  const { logout, session } = useAuth();
  const { habits, today, createHabit } = useHabits();
  const [createOpen, setCreateOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);

  const greeting = getGreeting();
  const userName = session?.email?.split("@")[0] ?? "there";
  const randomMessage = GREETINGS[new Date().getDay() % GREETINGS.length];

  return (
    <div
      data-testid="dashboard-page"
      className="relative flex flex-1 flex-col"
      style={{ backgroundColor: "var(--color-paper)" }}
    >
      <DashboardHeader
        onOpenCreateHabitForm={() => setCreateOpen(true)}
        onOpenLogoutConfirmationModal={() => setLogoutOpen(true)}
      />

      {/* Hero section */}
      <section
        className="border-b"
        style={{ borderColor: "var(--color-ink-hairline)" }}
      >
        <div className="mx-auto w-full max-w-6xl px-6 py-10 sm:px-10 sm:py-14">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="anim-fade-up space-y-2">
              <p
                className="text-sm font-semibold uppercase tracking-widest"
                style={{ color: "var(--color-primary)" }}
              >
                ✦ {greeting}, {userName}!
              </p>
              <h1
                className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
                style={{ color: "var(--color-ink)" }}
              >
                {randomMessage.heading}
              </h1>
              <p
                className="text-base leading-relaxed"
                style={{ color: "var(--color-ink-soft)" }}
              >
                {randomMessage.sub}
              </p>
            </div>
            <div
              className="anim-fade-up delay-100 flex-shrink-0 rounded-2xl px-5 py-3 text-right"
              style={{
                background: "var(--color-paper-soft)",
                border: "1px solid var(--color-ink-hairline)",
              }}
            >
              <p
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: "var(--color-ink-soft)" }}
              >
                Today
              </p>
              <p
                className="mt-1 text-sm font-bold"
                style={{ color: "var(--color-ink)" }}
              >
                {getDateInLongFormat(today)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      {habits.length > 0 && <DashboardStats />}

      {/* Main content */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10 sm:px-10 sm:py-12">
        {habits.length > 0 ? (
          <HabitList habits={habits} today={today} />
        ) : (
          <EmptyState onOpenCreateHabitModal={() => setCreateOpen(true)} />
        )}
      </main>

      {/* Footer */}
      <footer
        className="border-t"
        style={{ borderColor: "var(--color-ink-hairline)" }}
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-2 px-6 py-5 text-center sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-2">
            <div
              className="flex h-6 w-6 items-center justify-center rounded-lg text-xs font-bold text-white"
              style={{ background: "linear-gradient(135deg, #4f46e5, #818cf8)" }}
            >
              ✦
            </div>
            <p
              className="text-xs font-medium"
              style={{ color: "var(--color-ink-soft)" }}
            >
              Habit Tracker · Build better habits, one day at a time
            </p>
          </div>
          <p
            className="text-xs"
            style={{ color: "var(--color-ink-soft)", opacity: 0.6 }}
          >
            Data stored locally · Your privacy is protected · © 2025
          </p>
        </div>
      </footer>

      <CreateHabitModal
        isModalOpen={createOpen}
        onCloseModal={() => setCreateOpen(false)}
        onSubmitHabit={(data: CreateHabitDTO) => {
          createHabit(data);
          setCreateOpen(false);
        }}
      />

      <ConfirmDialog
        open={logoutOpen}
        onClose={() => setLogoutOpen(false)}
        onConfirm={logout}
        eyebrow="Sign out"
        title="Ready to take a break?"
        message="Your habits and progress are safely saved. Come back anytime to continue your streak!"
        confirmLabel="Yes, sign me out"
        cancelLabel="Stay logged in"
        confirmTestId="confirm-logout-button"
        variant="default"
      />
    </div>
  );
};

export default DashboardPageUI;
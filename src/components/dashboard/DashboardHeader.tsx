"use client";

import ThemeToggle from "../shared/ThemeToggle";
import {
  HiOutlineArrowRightOnRectangle,
  HiOutlinePlus,
  HiOutlineSparkles,
} from "react-icons/hi2";

type Props = {
  onOpenCreateHabitForm: () => void;
  onOpenLogoutConfirmationModal: () => void;
};

const DashboardHeader: React.FC<Props> = ({
  onOpenCreateHabitForm,
  onOpenLogoutConfirmationModal,
}) => {
  return (
    <header
      className="sticky top-0 z-30 border-b"
      style={{
        backgroundColor: "var(--color-paper)",
        borderColor: "var(--color-ink-hairline)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4 sm:px-10">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-xl text-sm font-bold text-white shadow-lg"
            style={{
              background: "linear-gradient(135deg, #4f46e5, #818cf8)",
            }}
          >
            ✦
          </div>
          <div className="flex flex-col">
            <span
              className="text-base font-bold leading-none"
              style={{ color: "var(--color-ink)" }}
            >
              Habit Tracker
            </span>
            <span
              className="text-[10px] font-medium leading-none"
              style={{ color: "var(--color-ink-soft)" }}
            >
              Daily Progress
            </span>
          </div>
        </div>

        {/* Actions */}
        <nav
          className="flex items-center gap-2"
          aria-label="Dashboard actions"
        >
          <ThemeToggle />

          <button
            type="button"
            data-testid="create-habit-button"
            onClick={onOpenCreateHabitForm}
            className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-[0.97]"
            style={{
              background: "linear-gradient(135deg, #4f46e5, #6366f1)",
              boxShadow: "0 2px 8px rgba(79,70,229,0.35)",
            }}
          >
            <HiOutlinePlus className="h-4 w-4" />
            <span className="hidden sm:inline">New Habit</span>
          </button>

          <button
            type="button"
            data-testid="auth-logout-button"
            onClick={onOpenLogoutConfirmationModal}
            aria-label="Sign out"
            className="flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition-all hover:opacity-80 sm:px-4"
            style={{
              borderColor: "var(--color-ink-hairline)",
              color: "var(--color-ink-soft)",
            }}
          >
            <HiOutlineArrowRightOnRectangle className="h-4 w-4" />
            <span className="hidden sm:inline">Sign out</span>
          </button>
        </nav>
      </div>
    </header>
  );
};

export default DashboardHeader;
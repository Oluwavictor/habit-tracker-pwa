"use client";

import { useEffect, useState } from "react";
import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi2";

const STORAGE_KEY = "habit-tracker-theme";
type Theme = "light" | "dark";

const ThemeToggle = () => {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "dark" || saved === "light") {
        setTheme(saved);
      } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        setTheme("dark");
      }
    } catch {
      // localStorage unavailable
    }
  }, []);

  const toggle = () => {
    const next: Theme = theme === "light" ? "dark" : "light";
    setTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
      document.documentElement.setAttribute("data-theme", next);
    } catch {
      // localStorage unavailable
    }
  };

  if (!mounted) {
    return (
      <div
        className="h-10 w-10 rounded-xl border"
        style={{ borderColor: "var(--color-ink-hairline)" }}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      className="flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 hover:scale-105 active:scale-95"
      style={{
        borderColor: "var(--color-ink-hairline)",
        color: "var(--color-ink-soft)",
        backgroundColor: "var(--color-paper-soft)",
      }}
    >
      {theme === "light" ? (
        <HiOutlineMoon className="h-4 w-4" aria-hidden="true" />
      ) : (
        <HiOutlineSun className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
};

export default ThemeToggle;
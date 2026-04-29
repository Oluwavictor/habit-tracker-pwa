import type { User, Session } from "@/types/auth";
import type { Habit } from "@/types/habit";

const KEYS = {
  USERS: "habit-tracker-users",
  SESSION: "habit-tracker-session",
  HABITS: "habit-tracker-habits",
} as const;

// Users

export function getStoredUsers(): User[] {
  try {
    const raw = localStorage.getItem(KEYS.USERS);
    if (!raw) return [];
    return JSON.parse(raw) as User[];
  } catch {
    return [];
  }
}

export function setStoredUsers(users: User[]): void {
  localStorage.setItem(KEYS.USERS, JSON.stringify(users));
}

// Session

export function getStoredSession(): Session | null {
  try {
    const raw = localStorage.getItem(KEYS.SESSION);
    if (!raw || raw === "null") return null;

    const parsed = JSON.parse(raw);

    // Must be a non-null object
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null;
    }

    // Must have both required fields as non-empty strings
    if (
      typeof parsed.userId !== "string" ||
      typeof parsed.email !== "string" ||
      parsed.userId.trim() === "" ||
      parsed.email.trim() === ""
    ) {
      return null;
    }

    return { userId: parsed.userId, email: parsed.email };
  } catch {
    return null;
  }
}

export function setStoredSession(session: Session | null): void {
  localStorage.setItem(KEYS.SESSION, JSON.stringify(session));
}

export function clearStoredSession(): void {
  localStorage.setItem(KEYS.SESSION, "null");
}

// Habits

export function getStoredHabits(): Habit[] {
  try {
    const raw = localStorage.getItem(KEYS.HABITS);
    if (!raw) return [];
    return JSON.parse(raw) as Habit[];
  } catch {
    return [];
  }
}

export function setStoredHabits(habits: Habit[]): void {
  localStorage.setItem(KEYS.HABITS, JSON.stringify(habits));
}
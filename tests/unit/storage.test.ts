import { describe, it, expect, beforeEach } from "vitest";
import {
  getStoredUsers,
  setStoredUsers,
  getStoredSession,
  setStoredSession,
  clearStoredSession,
  getStoredHabits,
  setStoredHabits,
} from "@/lib/storage";
import type { User, Session } from "@/types/auth";
import type { Habit } from "@/types/habit";

const makeUser = (overrides: Partial<User> = {}): User => ({
  id: "user-1",
  email: "test@example.com",
  password: "password123",
  createdAt: "2025-01-01T00:00:00.000Z",
  ...overrides,
});

const makeHabit = (overrides: Partial<Habit> = {}): Habit => ({
  id: "habit-1",
  userId: "user-1",
  name: "Drink Water",
  description: "",
  frequency: "daily",
  createdAt: "2025-01-01T00:00:00.000Z",
  completions: [],
  ...overrides,
});

describe("storage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe("users", () => {
    it("returns empty array when no users stored", () => {
      expect(getStoredUsers()).toEqual([]);
    });

    it("stores and retrieves users", () => {
      const users = [makeUser()];
      setStoredUsers(users);
      expect(getStoredUsers()).toEqual(users);
    });

    it("returns empty array when stored value is corrupted", () => {
      localStorage.setItem("habit-tracker-users", "not-valid-json{{");
      expect(getStoredUsers()).toEqual([]);
    });
  });

  describe("session", () => {
    it("returns null when no session stored", () => {
      expect(getStoredSession()).toBeNull();
    });

    it("returns null when session is explicitly null", () => {
      localStorage.setItem("habit-tracker-session", "null");
      expect(getStoredSession()).toBeNull();
    });

    it("stores and retrieves a session", () => {
      const session: Session = { userId: "user-1", email: "test@example.com" };
      setStoredSession(session);
      expect(getStoredSession()).toEqual(session);
    });

    it("clears the session with clearStoredSession", () => {
      const session: Session = { userId: "user-1", email: "test@example.com" };
      setStoredSession(session);
      clearStoredSession();
      expect(getStoredSession()).toBeNull();
    });

    it("returns null when stored value is corrupted", () => {
      localStorage.setItem("habit-tracker-session", "not-valid-json{{");
      expect(getStoredSession()).toBeNull();
    });

    it("returns null when session object is missing required fields", () => {
      localStorage.setItem(
        "habit-tracker-session",
        JSON.stringify({ userId: "user-1" })
      );
      expect(getStoredSession()).toBeNull();
    });
  });

  describe("habits", () => {
    it("returns empty array when no habits stored", () => {
      expect(getStoredHabits()).toEqual([]);
    });

    it("stores and retrieves habits", () => {
      const habits = [makeHabit()];
      setStoredHabits(habits);
      expect(getStoredHabits()).toEqual(habits);
    });

    it("returns empty array when stored value is corrupted", () => {
      localStorage.setItem("habit-tracker-habits", "not-valid-json{{");
      expect(getStoredHabits()).toEqual([]);
    });

    it("stores multiple habits", () => {
      const habits = [
        makeHabit({ id: "h1", name: "Drink Water" }),
        makeHabit({ id: "h2", name: "Morning Run" }),
      ];
      setStoredHabits(habits);
      const retrieved = getStoredHabits();
      expect(retrieved).toHaveLength(2);
      expect(retrieved[0].name).toBe("Drink Water");
      expect(retrieved[1].name).toBe("Morning Run");
    });
  });
});
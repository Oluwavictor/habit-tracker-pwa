import { describe, it, expect } from "vitest";
import { getCompletedToday, getTotalStreakCount } from "@/lib/streak";
import type { Habit } from "@/types/habit";

const today = "2025-01-15";
const yesterday = "2025-01-14";

const makeHabit = (completions: string[], id = "h1"): Habit => ({
  id,
  userId: "user-1",
  name: "Test Habit",
  description: "",
  frequency: "daily",
  createdAt: "2025-01-01T00:00:00.000Z",
  completions,
});

describe("streak helpers", () => {
  describe("getCompletedToday", () => {
    it("returns 0 when no habits are completed today", () => {
      const habits = [makeHabit([yesterday]), makeHabit([], "h2")];
      expect(getCompletedToday(today, habits)).toBe(0);
    });

    it("returns the count of habits completed today", () => {
      const habits = [
        makeHabit([today], "h1"),
        makeHabit([today], "h2"),
        makeHabit([yesterday], "h3"),
      ];
      expect(getCompletedToday(today, habits)).toBe(2);
    });

    it("returns 0 for an empty habits list", () => {
      expect(getCompletedToday(today, [])).toBe(0);
    });

    it("returns correct count when all habits are completed today", () => {
      const habits = [
        makeHabit([today], "h1"),
        makeHabit([today], "h2"),
      ];
      expect(getCompletedToday(today, habits)).toBe(2);
    });
  });

  describe("getTotalStreakCount", () => {
    it("returns 0 when no habits have active streaks", () => {
      const habits = [makeHabit([yesterday]), makeHabit([], "h2")];
      expect(getTotalStreakCount(today, habits)).toBe(0);
    });

    it("returns sum of all active streaks", () => {
      const habits = [
        makeHabit([today], "h1"),// streak: 1
        makeHabit([yesterday, today], "h2"), // streak: 2
        makeHabit([yesterday], "h3"),  // streak: 0 (today not done)
      ];
      expect(getTotalStreakCount(today, habits)).toBe(3);
    });

    it("returns 0 for an empty habits list", () => {
      expect(getTotalStreakCount(today, [])).toBe(0);
    });
  });
});
import { describe, it, expect } from "vitest";
import { toggleHabitCompletion } from "@/lib/habits";
import { Habit } from "@/types/habit";

const makeHabit = (completions: string[]): Habit => ({
  id: "habit-1",
  userId: "user-1",
  name: "Drink Water",
  description: "Stay hydrated",
  frequency: "daily",
  createdAt: "2025-01-01T00:00:00.000Z",
  completions,
});

describe("toggleHabitCompletion", () => {
  it("adds a completion date when the date is not present", () => {
    const habit = makeHabit([]);
    const result = toggleHabitCompletion(habit, "2025-01-15");
    expect(result.completions).toContain("2025-01-15");
    expect(result.completions).toHaveLength(1);
  });

  it("removes a completion date when the date already exists", () => {
    const habit = makeHabit(["2025-01-15", "2025-01-14"]);
    const result = toggleHabitCompletion(habit, "2025-01-15");
    expect(result.completions).not.toContain("2025-01-15");
    expect(result.completions).toContain("2025-01-14");
    expect(result.completions).toHaveLength(1);
  });

  it("does not mutate the original habit object", () => {
    const original = makeHabit(["2025-01-14"]);
    const originalCompletionsCopy = [...original.completions];
    toggleHabitCompletion(original, "2025-01-15");
    expect(original.completions).toEqual(originalCompletionsCopy);
  });

  it("does not return duplicate completion dates", () => {
    const habit = makeHabit(["2025-01-15", "2025-01-15"]);
    const result = toggleHabitCompletion(habit, "2025-01-14");
    const uniqueDates = Array.from(new Set(result.completions));
    expect(result.completions).toEqual(uniqueDates);
  });
});
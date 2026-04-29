import type { Habit } from "@/types/habit";
import { calculateCurrentStreak } from "./streaks";

export function getCompletedToday(today: string, habits: Habit[]): number {
  return habits.filter((h) => h.completions.includes(today)).length;
}

export function getTotalStreakCount(today: string, habits: Habit[]): number {
  return habits.reduce(
    (sum, habit) => sum + calculateCurrentStreak(habit.completions, today),
    0
  );
}

import { describe, it, expect } from "vitest";
import { calculateCurrentStreak } from "@/lib/streaks";

describe("calculateCurrentStreak", () => {
  const today = "2025-01-15";
  const yesterday = "2025-01-14";
  const twoDaysAgo = "2025-01-13";
  const threeDaysAgo = "2025-01-12";

  it("returns 0 when completions is empty", () => {
    expect(calculateCurrentStreak([], today)).toBe(0);
  });

  it("returns 0 when today is not completed", () => {
    expect(calculateCurrentStreak([yesterday], today)).toBe(0);
    expect(calculateCurrentStreak([twoDaysAgo, yesterday], today)).toBe(0);
  });

  it("returns the correct streak for consecutive completed days", () => {
    expect(calculateCurrentStreak([today], today)).toBe(1);
    expect(calculateCurrentStreak([yesterday, today], today)).toBe(2);
    expect(
      calculateCurrentStreak([twoDaysAgo, yesterday, today], today)
    ).toBe(3);
    expect(
      calculateCurrentStreak([threeDaysAgo, twoDaysAgo, yesterday, today], today)
    ).toBe(4);
  });

  it("ignores duplicate completion dates", () => {
    expect(
      calculateCurrentStreak([today, today, today], today)
    ).toBe(1);
    expect(
      calculateCurrentStreak([yesterday, yesterday, today, today], today)
    ).toBe(2);
  });

  it("breaks the streak when a calendar day is missing", () => {
    // today is complete but yesterday is missing — streak is 1
    expect(
      calculateCurrentStreak([twoDaysAgo, today], today)
    ).toBe(1);
    // yesterday missing between a run of older days and today
    expect(
      calculateCurrentStreak([threeDaysAgo, twoDaysAgo, today], today)
    ).toBe(1);
  });
});
import { describe, it, expect } from "vitest";
import { getHabitSlug } from "@/lib/slug";

describe("getHabitSlug", () => {
  it("returns lowercase hyphenated slug for a basic habit name", () => {
    expect(getHabitSlug("Drink Water")).toBe("drink-water");
    expect(getHabitSlug("Read Books")).toBe("read-books");
    expect(getHabitSlug("Exercise Daily")).toBe("exercise-daily");
  });

  it("trims outer spaces and collapses repeated internal spaces", () => {
    expect(getHabitSlug("  Morning Run  ")).toBe("morning-run");
    expect(getHabitSlug("drink  lots   of  water")).toBe("drink-lots-of-water");
    expect(getHabitSlug("  meditate   daily  ")).toBe("meditate-daily");
  });

  it("removes non alphanumeric characters except hyphens", () => {
    expect(getHabitSlug("Read & Write!")).toBe("read-write");
    expect(getHabitSlug("Drink (Water)")).toBe("drink-water");
    expect(getHabitSlug("habit@home")).toBe("habithome");
    expect(getHabitSlug("keep-the-streak")).toBe("keep-the-streak");
  });
});
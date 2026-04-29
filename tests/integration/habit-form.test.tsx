import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";
import HabitForm from "@/components/habits/HabitForm";
import HabitCard from "@/components/habits/HabitCard";
import HabitsContext, {
  HabitsContextValue,
} from "@/context/HabitsContext";
import type { Habit } from "@/types/habit";
import { calculateCurrentStreak } from "@/lib/streaks";
import { getHabitSlug } from "@/lib/slug";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: vi.fn() }),
}));

const today = new Date().toISOString().slice(0, 10);

const makeHabit = (overrides: Partial<Habit> = {}): Habit => ({
  id: "habit-abc",
  userId: "user-1",
  name: "Drink Water",
  description: "Stay hydrated",
  frequency: "daily",
  createdAt: "2025-01-01T00:00:00.000Z",
  completions: [],
  ...overrides,
});

const makeContext = (
  overrides: Partial<HabitsContextValue>
): HabitsContextValue => ({
  habits: [],
  today,
  createHabit: vi.fn(),
  updateHabit: vi.fn(),
  deleteHabit: vi.fn(),
  toggleCompletion: vi.fn(),
  ...overrides,
});

const renderWithHabits = (
  ui: React.ReactElement,
  contextValue: Partial<HabitsContextValue>
) => {
  return render(
    <HabitsContext.Provider value={makeContext(contextValue)}>
      {ui}
    </HabitsContext.Provider>
  );
};

describe("habit form", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("shows a validation error when habit name is empty", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(<HabitForm onSubmit={onSubmit} onCancel={vi.fn()} />);

    await user.click(screen.getByTestId("habit-save-button"));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(
        "Habit name is required"
      );
    });

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("creates a new habit and renders it in the list", async () => {
    const user = userEvent.setup();
    const createHabit = vi.fn();

    const { rerender } = render(
      <HabitForm onSubmit={createHabit} onCancel={vi.fn()} />
    );

    await user.type(screen.getByTestId("habit-name-input"), "Morning Run");
    await user.type(
      screen.getByTestId("habit-description-input"),
      "Run 5k every morning"
    );
    await user.click(screen.getByTestId("habit-save-button"));

    expect(createHabit).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Morning Run",
        description: "Run 5k every morning",
        frequency: "daily",
      })
    );

    // Render the created habit as a card and confirm it appears
    const newHabit = makeHabit({
      name: "Morning Run",
      description: "Run 5k every morning",
    });

    rerender(
      <HabitsContext.Provider
        value={makeContext({
          habits: [newHabit],
          createHabit,
        })}
      >
        <HabitCard habit={newHabit} today={today} />
      </HabitsContext.Provider>
    );

    expect(
      screen.getByTestId(`habit-card-${getHabitSlug("Morning Run")}`)
    ).toBeInTheDocument();
  });

  it("edits an existing habit and preserves immutable fields", async () => {
    const user = userEvent.setup();

    const originalHabit = makeHabit({
      id: "immutable-id",
      userId: "immutable-user",
      createdAt: "2025-01-01T00:00:00.000Z",
      completions: ["2025-01-10"],
    });

    const updateHabit = vi.fn();

    renderWithHabits(
      <HabitForm
        habit={originalHabit}
        onSubmit={(dto) => updateHabit(originalHabit.id, dto)}
        onCancel={vi.fn()}
      />,
      { updateHabit }
    );

    const nameInput = screen.getByTestId("habit-name-input");
    await user.clear(nameInput);
    await user.type(nameInput, "Drink More Water");

    await user.click(screen.getByTestId("habit-save-button"));

    expect(updateHabit).toHaveBeenCalledWith(
      "immutable-id",
      expect.objectContaining({ name: "Drink More Water" })
    );

    // Immutable fields must not be changed
    expect(originalHabit.id).toBe("immutable-id");
    expect(originalHabit.userId).toBe("immutable-user");
    expect(originalHabit.createdAt).toBe("2025-01-01T00:00:00.000Z");
    expect(originalHabit.completions).toEqual(["2025-01-10"]);
  });

  it("deletes a habit only after explicit confirmation", async () => {
    const user = userEvent.setup();
    const deleteHabit = vi.fn();
    const habit = makeHabit({ name: "Drink Water" });
    const slug = getHabitSlug(habit.name);

    renderWithHabits(<HabitCard habit={habit} today={today} />, {
      deleteHabit,
    });

    // Click delete - confirm dialog should open
    await user.click(screen.getByTestId(`habit-delete-${slug}`));

    await waitFor(() => {
      expect(screen.getByTestId("confirm-delete-button")).toBeInTheDocument();
    });

    // Not deleted yet
    expect(deleteHabit).not.toHaveBeenCalled();

    // Confirm deletion
    await user.click(screen.getByTestId("confirm-delete-button"));

    expect(deleteHabit).toHaveBeenCalledTimes(1);
    expect(deleteHabit).toHaveBeenCalledWith(habit.id);
  });

  it("toggles completion and updates the streak display", async () => {
    const user = userEvent.setup();

    const habit = makeHabit({ name: "Drink Water", completions: [] });
    const slug = getHabitSlug(habit.name);

    let currentHabit = { ...habit };

    const toggleCompletion = vi.fn().mockImplementation(() => {
      currentHabit = {
        ...currentHabit,
        completions: currentHabit.completions.includes(today)
          ? currentHabit.completions.filter((d) => d !== today)
          : [...currentHabit.completions, today],
      };
    });

    const { rerender } = render(
      <HabitsContext.Provider
        value={makeContext({ habits: [currentHabit], toggleCompletion })}
      >
        <HabitCard habit={currentHabit} today={today} />
      </HabitsContext.Provider>
    );

    // Initial streak should be 0
    expect(
      screen.getByTestId(`habit-streak-${slug}`)
    ).toHaveTextContent("0");

    // Click complete
    await user.click(screen.getByTestId(`habit-complete-${slug}`));
    expect(toggleCompletion).toHaveBeenCalledWith(habit.id);

    // Re-render with updated completions
    currentHabit = { ...habit, completions: [today] };

    rerender(
      <HabitsContext.Provider
        value={makeContext({ habits: [currentHabit], toggleCompletion })}
      >
        <HabitCard habit={currentHabit} today={today} />
      </HabitsContext.Provider>
    );

    // Streak should now be 1
    expect(
      screen.getByTestId(`habit-streak-${slug}`)
    ).toHaveTextContent("1");

    // Verify streak calculation independently
    expect(calculateCurrentStreak(currentHabit.completions, today)).toBe(1);
  });
});
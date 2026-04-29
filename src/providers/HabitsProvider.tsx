"use client";

import { useCallback, useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import HabitsContext, { HabitsContextValue } from "@/context/HabitsContext";
import { Habit, CreateHabitDTO, UpdateHabitDTO } from "@/types/habit";
import { getStoredHabits, setStoredHabits } from "@/lib/storage";
import { toggleHabitCompletion } from "@/lib/habits";
import { getTodayString } from "@/lib/date";
import useAuth from "@/hooks/useAuth";

const HabitsProvider = ({ children }: { children: React.ReactNode }) => {
  const { session } = useAuth();
  const [habits, setHabits] = useState<Habit[]>([]);
  const today = getTodayString();

  useEffect(() => {
    if (!session) return;
    const all = getStoredHabits();
    const userHabits = all.filter((h) => h.userId === session.userId);
    setHabits(userHabits);
  }, [session]);

  const persist = useCallback(
    (updated: Habit[]) => {
      if (!session) return;
      const all = getStoredHabits();
      const others = all.filter((h) => h.userId !== session.userId);
      setStoredHabits([...others, ...updated]);
      setHabits(updated);
    },
    [session]
  );

  const createHabit = useCallback(
    (dto: CreateHabitDTO) => {
      if (!session) return;
      const newHabit: Habit = {
        id: uuidv4(),
        userId: session.userId,
        name: dto.name,
        description: dto.description,
        frequency: "daily",
        createdAt: new Date().toISOString(),
        completions: [],
      };
      persist([...habits, newHabit]);
    },
    [habits, persist, session]
  );

  const updateHabit = useCallback(
    (id: string, dto: UpdateHabitDTO) => {
      const updated = habits.map((h) =>
        h.id === id
          ? { ...h, name: dto.name, description: dto.description }
          : h
      );
      persist(updated);
    },
    [habits, persist]
  );

  const deleteHabit = useCallback(
    (id: string) => {
      persist(habits.filter((h) => h.id !== id));
    },
    [habits, persist]
  );

  const toggleCompletion = useCallback(
    (id: string) => {
      const updated = habits.map((h) =>
        h.id === id ? toggleHabitCompletion(h, today) : h
      );
      persist(updated);
    },
    [habits, persist, today]
  );

  const value: HabitsContextValue = {
    habits,
    today,
    createHabit,
    updateHabit,
    deleteHabit,
    toggleCompletion,
  };

  return (
    <HabitsContext.Provider value={value}>{children}</HabitsContext.Provider>
  );
};

export default HabitsProvider;
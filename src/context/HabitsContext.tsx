"use client";

import { createContext } from "react";
import type { Habit, CreateHabitDTO, UpdateHabitDTO } from "@/types/habit";

export type HabitsContextValue = {
  habits: Habit[];
  today: string;
  createHabit: (dto: CreateHabitDTO) => void;
  updateHabit: (id: string, dto: UpdateHabitDTO) => void;
  deleteHabit: (id: string) => void;
  toggleCompletion: (id: string) => void;
};

const HabitsContext = createContext<HabitsContextValue | null>(null);

export default HabitsContext;
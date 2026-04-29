"use client";

import { FormEvent, useEffect, useState } from "react";
import FormInput from "../ui/FormInput";
import { CreateHabitDTO, Habit, UpdateHabitDTO } from "@/types/habit";
import { validateHabitName } from "@/lib/validators";
import { HiArrowRight } from "react-icons/hi2";

interface Props {
  habit?: Habit;
  onSubmit: (data: CreateHabitDTO | UpdateHabitDTO) => void;
  onCancel: () => void;
}

const HabitForm: React.FC<Props> = ({ habit, onSubmit, onCancel }) => {
  const [nameError, setNameError] = useState<string | null>(null);
  const [name, setName] = useState(habit?.name ?? "");
  const [description, setDescription] = useState(habit?.description ?? "");

  useEffect(() => {
    setName(habit?.name ?? "");
    setDescription(habit?.description ?? "");
  }, [habit]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validation = validateHabitName(name);
    if (!validation.valid) {
      setNameError(validation.error);
      return;
    }

    setNameError(null);
    onSubmit({
      name: validation.value,
      description: description.trim(),
      frequency: "daily",
    });
  };

  return (
    <form
      data-testid="habit-form"
      onSubmit={handleSubmit}
      className="flex flex-col gap-6"
    >
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="habit-name"
          className="ledger-num text-ink-soft text-[10px] tracking-[0.22em] uppercase"
        >
          Habit name <span className="text-vermillion" aria-hidden="true">*</span>
        </label>
        <input
          id="habit-name"
          data-testid="habit-name-input"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (nameError) setNameError(null);
          }}
          placeholder="e.g. Drink Water"
          className={`bg-paper-soft border-ink/25 text-ink placeholder:text-ink-soft/50 focus-ink w-full border px-4 py-3 text-sm transition-colors focus:outline-none ${
            nameError ? "border-vermillion" : "focus:border-ink/60"
          }`}
        />
        {nameError && (
          <p className="text-vermillion text-xs" role="alert">
            {nameError}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="habit-description"
          className="ledger-num text-ink-soft text-[10px] tracking-[0.22em] uppercase"
        >
          Description{" "}
          <span className="text-ink-soft/60 text-[9px]">(optional)</span>
        </label>
        <textarea
          id="habit-description"
          data-testid="habit-description-input"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="A short note about this habit…"
          rows={3}
          className="bg-paper-soft border-ink/25 text-ink placeholder:text-ink-soft/50 focus-ink w-full resize-none border px-4 py-3 text-sm transition-colors focus:outline-none focus:border-ink/60"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="habit-frequency"
          className="ledger-num text-ink-soft text-[10px] tracking-[0.22em] uppercase"
        >
          Frequency
        </label>
        <select
          id="habit-frequency"
          data-testid="habit-frequency-select"
          defaultValue="daily"
          className="bg-paper-soft border-ink/25 text-ink focus-ink w-full border px-4 py-3 text-sm transition-colors focus:outline-none focus:border-ink/60"
        >
          <option value="daily">Daily</option>
        </select>
      </div>

      <hr className="rule" />

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="border-ink/25 text-ink hover:border-ink ledger-num inline-flex h-11 items-center justify-center border px-5 text-[10px] tracking-[0.22em] uppercase transition-colors"
        >
          Discard
        </button>
        <button
          type="submit"
          data-testid="habit-save-button"
          className="bg-ink text-paper border-ink hover:bg-vermillion hover:border-vermillion ledger-num group inline-flex h-11 items-center justify-center gap-2 border px-5 text-[10px] tracking-[0.22em] uppercase transition-colors"
        >
          {habit ? "Update entry" : "Inscribe habit"}
          <HiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </form>
  );
};

export default HabitForm;
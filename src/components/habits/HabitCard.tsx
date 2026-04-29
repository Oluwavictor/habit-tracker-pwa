"use client";

import { useState } from "react";
import type { Habit, CreateHabitDTO, UpdateHabitDTO } from "@/types/habit";
import { getHabitSlug } from "@/lib/slug";
import { calculateCurrentStreak } from "@/lib/streaks";
import useHabits from "@/hooks/useHabits";
import Modal from "../shared/Modal";
import ConfirmDialog from "../shared/ConfirmDialog";
import HabitForm from "./HabitForm";
import {
  HiOutlineCheckCircle,
  HiOutlineFire,
  HiOutlinePencilSquare,
  HiOutlineTrash,
  HiOutlineXCircle,
} from "react-icons/hi2";

interface Props {
  habit: Habit;
  today: string;
}

const HabitCard: React.FC<Props> = ({ habit, today }) => {
  const { updateHabit, deleteHabit, toggleCompletion } = useHabits();
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const slug = getHabitSlug(habit.name);
  const isCompleted = habit.completions.includes(today);
  const streak = calculateCurrentStreak(habit.completions, today);

  const handleEditSubmit = (dto: CreateHabitDTO | UpdateHabitDTO) => {
    updateHabit(habit.id, {
      name: dto.name,
      description: dto.description,
    });
    setEditOpen(false);
  };

  const handleDelete = () => {
    deleteHabit(habit.id);
  };

  return (
    <>
      <article
        data-testid={`habit-card-${slug}`}
        className="border p-5 transition-colors sm:p-6"
        style={{
          borderColor: isCompleted
            ? "var(--color-sage)"
            : "var(--color-ink-hairline)",
          backgroundColor: isCompleted
            ? "rgba(107, 125, 92, 0.06)"
            : "var(--color-paper-soft)",
        }}
      >
        <div className="flex items-start justify-between gap-4">
          {/* Left: toggle + name + description */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-3">
              <button
                type="button"
                data-testid={`habit-complete-${slug}`}
                onClick={() => toggleCompletion(habit.id)}
                aria-label={
                  isCompleted
                    ? `Unmark ${habit.name} as complete`
                    : `Mark ${habit.name} as complete`
                }
                aria-pressed={isCompleted}
                className="flex-shrink-0 transition-colors"
                style={{
                  color: isCompleted
                    ? "var(--color-sage)"
                    : "var(--color-ink-soft)",
                }}
              >
                {isCompleted ? (
                  <HiOutlineCheckCircle
                    className="h-6 w-6"
                    aria-hidden="true"
                  />
                ) : (
                  <HiOutlineXCircle
                    className="h-6 w-6"
                    aria-hidden="true"
                  />
                )}
              </button>

              <h3
                className="font-display text-lg italic leading-snug"
                style={{
                  color: isCompleted
                    ? "var(--color-ink-soft)"
                    : "var(--color-ink)",
                  textDecoration: isCompleted ? "line-through" : "none",
                }}
              >
                {habit.name}
              </h3>
            </div>

            {habit.description && (
              <p
                className="mt-2 pl-9 text-sm leading-relaxed"
                style={{ color: "var(--color-ink-soft)" }}
              >
                {habit.description}
              </p>
            )}
          </div>

          {/* Right: streak + actions */}
          <div className="flex flex-shrink-0 flex-col items-end gap-3">
            {/* Streak display */}
            <div
              data-testid={`habit-streak-${slug}`}
              aria-label={`Current streak: ${streak} day${streak !== 1 ? "s" : ""}`}
              className="ledger-num inline-flex items-center gap-1.5 text-sm font-medium"
              style={{
                color:
                  streak > 0
                    ? "var(--color-vermillion)"
                    : "var(--color-ink-soft)",
              }}
            >
              <HiOutlineFire className="h-4 w-4" aria-hidden="true" />
              <span>{streak}</span>
            </div>

            {/* Edit / Delete */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                data-testid={`habit-edit-${slug}`}
                onClick={() => setEditOpen(true)}
                aria-label={`Edit ${habit.name}`}
                className="inline-flex h-8 w-8 items-center justify-center border transition-colors"
                style={{
                  borderColor: "var(--color-ink-hairline)",
                  color: "var(--color-ink-soft)",
                }}
              >
                <HiOutlinePencilSquare className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                data-testid={`habit-delete-${slug}`}
                onClick={() => setDeleteOpen(true)}
                aria-label={`Delete ${habit.name}`}
                className="inline-flex h-8 w-8 items-center justify-center border transition-colors"
                style={{
                  borderColor: "var(--color-ink-hairline)",
                  color: "var(--color-ink-soft)",
                }}
              >
                <HiOutlineTrash className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Card footer */}
        <div
          className="mt-4 flex items-center justify-between border-t pt-4 pl-9"
          style={{ borderColor: "var(--color-ink-faint)" }}
        >
          <span
            className="ledger-num text-[10px] tracking-[0.18em] uppercase"
            style={{ color: "var(--color-ink-soft)" }}
          >
            {habit.frequency}
          </span>
          <span
            className="ledger-num text-[10px] tracking-[0.18em] uppercase"
            style={{
              color: isCompleted
                ? "var(--color-sage)"
                : "var(--color-ink-soft)",
              opacity: isCompleted ? 1 : 0.6,
            }}
          >
            {isCompleted ? "✦ logged today" : "not yet logged"}
          </span>
        </div>
      </article>

      {/* Edit Modal */}
      <Modal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="Amend the entry."
        eyebrow="Edit habit"
      >
        <HabitForm
          habit={habit}
          onSubmit={handleEditSubmit}
          onCancel={() => setEditOpen(false)}
        />
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleDelete}
        eyebrow="Remove entry"
        title="Tear out this page?"
        message={`"${habit.name}" will be permanently removed from the ledger. This cannot be undone.`}
        confirmLabel="Remove it"
        cancelLabel="Keep it"
        confirmTestId="confirm-delete-button"
        variant="danger"
      />
    </>
  );
};

export default HabitCard;
"use client";

import useHabits from "@/hooks/useHabits";
import { getCompletedToday } from "@/lib/streak";
import Stat from "./Stat";

const DashboardStats: React.FC = () => {
  const { habits, today } = useHabits();

  const completedCount = getCompletedToday(today, habits);

  return (
    <section
      className="border-b"
      style={{ borderColor: "var(--color-ink-hairline)" }}
      aria-label="Habit statistics"
    >
      <div className="mx-auto grid w-full max-w-5xl grid-cols-2 px-6 sm:px-10">
        <Stat label="Total entries" value={habits.length} />
        <Stat
          label="Kept today"
          value={`${completedCount} / ${habits.length}`}
          accent
          align="right"
        />
      </div>
    </section>
  );
};

export default DashboardStats;

import { Habit } from "@/types/habit";
import HabitCard from "./HabitCard";

interface Props {
  habits: Habit[];
  today: string;
}

const HabitList: React.FC<Props> = ({ habits, today }) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="ledger-num text-ink-soft text-[10px] tracking-[0.22em] uppercase">
          ❦ Your habits — {habits.length}{" "}
          {habits.length === 1 ? "entry" : "entries"}
        </p>
      </div>
      <hr className="rule" />
      <ul className="flex flex-col gap-4" role="list">
        {habits.map((habit) => (
          <li key={habit.id}>
            <HabitCard habit={habit} today={today} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HabitList;
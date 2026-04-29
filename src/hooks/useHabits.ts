import HabitsContext from "@/context/HabitsContext";
import { useContext } from "react";

const useHabits = () => {
  const ctx = useContext(HabitsContext);
  if (!ctx) {
    throw new Error("useHabits must be used within a HabitsProvider");
  }
  return ctx;
};

export default useHabits;
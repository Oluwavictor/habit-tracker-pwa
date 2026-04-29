export type Habit = {
	id: string;
	userId: string;
	name: string;
	description: string;
	frequency: "daily";
	createdAt: string;
	completions: string[];
  };
  
  export type CreateHabitDTO = {
	name: string;
	description: string;
	frequency: "daily";
  };
  
  export type UpdateHabitDTO = {
	name: string;
	description: string;
  };
import {
  createHabitRepo,
  deleteHabitRepo,
  getHabitByIdRepo,
  getHabitsRepo,
  updateHabitRepo,
} from "../repositories/habit.repository";

export const createHabit = async (
  userId: string,
  title: string,
  description: string,
  category: string,
  frequency: string
) => {
  return createHabitRepo(
    userId,
    title,
    description,
    category,
    frequency
  );
};

export const getHabits = async (
  userId: string
) => {
  return getHabitsRepo(userId);
};

export const getHabitById = async (
  id: string
) => {
  return getHabitByIdRepo(id);
};

export const updateHabit = async (
  id: string,
  title: string,
  description: string,
  category: string,
  frequency: string
) => {
  return updateHabitRepo(
    id,
    title,
    description,
    category,
    frequency
  );
};

export const deleteHabit = async (
  id: string
) => {
  return deleteHabitRepo(id);
};
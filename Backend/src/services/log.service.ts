import {
  createLogRepo,
  deleteLogRepo,
  getLogsByHabitRepo,
  updateLogRepo,
} from "../repositories/log.repository";

export const createLog = async (
  habitId: string,
  completedDate: string,
  status: string
) => {
  return createLogRepo(
    habitId,
    completedDate,
    status
  );
};

export const getLogsByHabit = async (
  habitId: string
) => {
  return getLogsByHabitRepo(habitId);
};

export const updateLog = async (
  id: string,
  completedDate: string,
  status: string
) => {
  return updateLogRepo(
    id,
    completedDate,
    status
  );
};

export const deleteLog = async (
  id: string
) => {
  return deleteLogRepo(id);
};
import { Response } from "express";

import { AuthRequest } from "../middlewares/auth.middleware";

import {
  createHabit,
  deleteHabit,
  getHabitById,
  getHabits,
  updateHabit,
} from "../services/habit.service";

import {
  createHabitSchema,
  updateHabitSchema,
} from "../validators/habit.validator";

export const createHabitController = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const data =
      createHabitSchema.parse(req.body);

    const habit = await createHabit(
      req.user!.userId,
      data.title,
      data.description || "",
      data.category,
      data.frequency
    );

    res.status(201).json({
      success: true,
      data: habit,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getHabitsController = async (
  req: AuthRequest,
  res: Response
) => {
  const habits = await getHabits(
    req.user!.userId
  );

  res.json({
    success: true,
    data: habits,
  });
};

export const getHabitController = async (
  req: AuthRequest,
  res: Response
) => {
  const habit = await getHabitById(
     String(req.params.id),
  );

  res.json({
    success: true,
    data: habit,
  });
};

export const updateHabitController = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const data =
      updateHabitSchema.parse(req.body);

    const habit = await updateHabit(
      String(req.params.id),
      data.title,
      data.description || "",
      data.category,
      data.frequency
    );

    res.json({
      success: true,
      data: habit,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteHabitController = async (
  req: AuthRequest,
  res: Response
) => {
  await deleteHabit(String(req.params.id));

  res.json({
    success: true,
    message: "Habit deleted",
  });
};
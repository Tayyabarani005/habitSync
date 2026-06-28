import { z } from "zod";

export const createHabitSchema = z.object({
  title: z.string().min(2),
  description: z.string().optional(),
  category: z.string().min(2),
  frequency: z.string().min(2),
});

export const updateHabitSchema = z.object({
  title: z.string().min(2),
  description: z.string().optional(),
  category: z.string().min(2),
  frequency: z.string().min(2),
});
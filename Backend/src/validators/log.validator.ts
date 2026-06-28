import { z } from "zod";

export const createLogSchema = z.object({
  habitId: z.string().uuid(),
  completedDate: z.string(),
  status: z.enum(["Completed", "Missed"]),
});

export const updateLogSchema = z.object({
  completedDate: z.string(),
  status: z.enum(["Completed", "Missed"]),
});
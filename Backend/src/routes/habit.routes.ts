import { Router } from "express";

import {
  createHabitController,
  deleteHabitController,
  getHabitController,
  getHabitsController,
  updateHabitController,
} from "../controllers/habit.controller";

import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

router.use(authenticate);

router.post("/", createHabitController);

router.get("/", getHabitsController);

router.get("/:id", getHabitController);

router.put("/:id", updateHabitController);

router.delete("/:id", deleteHabitController);

export default router;
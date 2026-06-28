import { Router } from "express";

import {
  createLogController,
  deleteLogController,
  getLogsController,
  updateLogController,
} from "../controllers/log.controller";

import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

router.use(authenticate);

router.post("/", createLogController);

router.get("/:habitId", getLogsController);

router.put("/:id", updateLogController);

router.delete("/:id", deleteLogController);

export default router;
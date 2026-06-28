import { Router } from "express";
import { getStatsController } from "../controllers/stats.controller";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

router.use(authenticate);

router.get("/", getStatsController);

export default router;

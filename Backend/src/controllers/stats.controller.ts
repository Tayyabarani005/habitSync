import { Response } from "express";
import { AuthRequest } from "../middlewares/auth.middleware";
import { getDashboardStats } from "../services/stats.service";

export const getStatsController = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access",
      });
    }

    const stats = await getDashboardStats(userId);

    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || "Failed to calculate stats",
    });
  }
};

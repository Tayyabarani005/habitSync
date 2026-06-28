import { Request, Response } from "express";

import {
  createLog,
  deleteLog,
  getLogsByHabit,
  updateLog,
} from "../services/log.service";

import {
  createLogSchema,
  updateLogSchema,
} from "../validators/log.validator";

export const createLogController = async (
  req: Request,
  res: Response
) => {
  try {
    const data =
      createLogSchema.parse(req.body);

    const log = await createLog(
      data.habitId,
      data.completedDate,
      data.status
    );

    res.status(201).json({
      success: true,
      data: log,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getLogsController = async (
  req: Request,
  res: Response
) => {
  const logs = await getLogsByHabit(
    String(req.params.habitId)
  );

  res.json({
    success: true,
    data: logs,
  });
};

export const updateLogController = async (
  req: Request,
  res: Response
) => {
  try {
    const data =
      updateLogSchema.parse(req.body);

    const log = await updateLog(
      String(req.params.id),
      data.completedDate,
      data.status
    );

    res.json({
      success: true,
      data: log,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteLogController = async (
  req: Request,
  res: Response
) => {
  await deleteLog(
    String(req.params.id)
  );

  res.json({
    success: true,
    message: "Log deleted",
  });
};
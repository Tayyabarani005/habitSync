import { Request, Response } from "express";

import {
  loginUser,
  registerUser,
} from "../services/auth.service";

import {
  loginSchema,
  registerSchema,
} from "../validators/auth.validator";

export const register = async (
  req: Request,
  res: Response
) => {
  try {
    const validated =
      registerSchema.parse(req.body);

    const user = await registerUser(
      validated.name,
      validated.email,
      validated.password
    );

    res.status(201).json({
      success: true,
      data: user,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const login = async (
  req: Request,
  res: Response
) => {
  try {
    const validated =
      loginSchema.parse(req.body);

    const result = await loginUser(
      validated.email,
      validated.password
    );

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
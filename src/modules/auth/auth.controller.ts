import type { Request, Response } from "express";
import sendResponse from "../../utils/sendResponse";
import { authService } from "./auth.service";

const signup = async (req: Request, res: Response) => {
  try {

    if (req.body.role !== "organizer" && req.body.role !== "attendee") {
      return sendResponse(res, {
        statusCode: 400,
        success: false,
        message: "Invalid role. Only 'attendee' and 'organizer' are accepted.",
      });
    }

    const result = await authService.createUserIntoDB(req.body);

    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "User registered successfully!",
      data: result.rows[0],
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 409,
      success: false,
      message: "Email already registered",
      error: error,
    });
  }
};

const loginUser = async (req: Request, res: Response) => {
  try {
    const result = await authService.loginUserIntoDB(req.body);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Login successful",
      data: result,
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 401,
      success: false,
      message: "Invalid email or password",
      error: error,
    });
  }
};

export const authController = {
  signup,
  loginUser,
};

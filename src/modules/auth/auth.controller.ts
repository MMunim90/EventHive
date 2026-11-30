import type { Request, Response } from "express";
import sendResponse from "../../utils/sendResponse";

const signup = async (req: Request, res: Response) => {
  try {
    const result = "#";

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "User created successfully!",
    //   data: result.rows[0],
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 500,
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

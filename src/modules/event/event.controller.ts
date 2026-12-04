import type { Request, Response } from "express";
import { eventService } from "./event.service";
import sendResponse from "../../utils/sendResponse";

const createEvent = async (req: Request, res: Response) => {
  try {
    const organizer_id = req.user?.id;
    const result = await eventService.createEventsIntoDB(req.body, organizer_id);

    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Event created successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 401,
      success: false,
      message: "Missing/Invalid token.",
      error: error,
    });
  }
};

export const eventController = {
    createEvent,
}
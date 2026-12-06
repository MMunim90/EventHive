import type { Request, Response } from "express";
import { eventService } from "./event.service";
import sendResponse from "../../utils/sendResponse";
import type { IQuery } from "./event.interface";

const createEvent = async (req: Request, res: Response) => {
  try {
    const organizer_id = req.user?.id;
    const result = await eventService.createEventsIntoDB(
      req.body,
      organizer_id,
    );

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

const getAllEvents = async (req: Request, res: Response) => {
  try {
    const query = req.query as IQuery;

    const result = await eventService.getEventsFromDB(query);

    // console.log(result);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Events retrieved successfully",
      data: result.rows,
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

const getSingleEvent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await eventService.getSingleEventsFromDB(id as string);

    if (result.rowCount === 0) {
      return sendResponse(res, {
        statusCode: 404,
        success: false,
        message: "Event not found",
      });
    }

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Events retrieved successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 400,
      success: false,
      message: "Invalid id",
      error: error,
    });
  }
};

const updateEvent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if(Object.keys(req.body).length === 0){
      return sendResponse(res, {
        statusCode: 400,
        success: false,
        message: "Request cannot be empty. At least one field required",
      });
    }

    const event = await eventService.getSingleEventsFromDB(id as string);

    if (event.rowCount === 0) {
      return sendResponse(res, {
        statusCode: 404,
        success: false,
        message: "Event not found",
      });
    }

    if (event.rows[0].organizer_id !== req.user?.id) {
      return sendResponse(res, {
        statusCode: 403,
        success: false,
        message: "You are not the owner of this event.",
      });
    }

    const result = await eventService.updateEventOnDB(id as string, req.body);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Event updated successfully.",
      data: result.rows[0],
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 400,
      success: false,
      message: "Invalid id",
      error: error,
    });
  }
};

const deleteEvent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const event = await eventService.getSingleEventsFromDB(id as string);

    if (event.rowCount === 0) {
      return sendResponse(res, {
        statusCode: 404,
        success: false,
        message: "Event not found",
      });
    }

    if (event.rows[0].organizer_id !== req.user?.id) {
      return sendResponse(res, {
        statusCode: 403,
        success: false,
        message: "Not the owner",
      });
    }

    const bookedEvent = await eventService.getBookingsFromDB();

    for (let e in bookedEvent.rows) {
      if (
        Number(bookedEvent.rows[e].event_id) === Number(id) &&
        bookedEvent.rows[e].status === "confirmed"
      ) {
        return sendResponse(res, {
          statusCode: 400,
          success: false,
          message: "Event has confirmed bookings. You cannot delete it.",
        });
      }
    }

    const result = await eventService.deleteEventFromDB(id as string);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Event deleted successfully.",
      data: result.oid,
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 400,
      success: false,
      message: "Invalid id",
      error: error,
    });
  }
};

export const eventController = {
  createEvent,
  getAllEvents,
  getSingleEvent,
  updateEvent,
  deleteEvent,
};

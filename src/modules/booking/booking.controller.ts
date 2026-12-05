import type { Request, Response } from "express";
import { bookingService } from "./booking.service";
import sendResponse from "../../utils/sendResponse";

const bookTicket = async (req: Request, res: Response) => {
  try {
    const attendee_id = req.user?.id;

    if(req.body.tickets_booked <= 0){
      return sendResponse(res, {
        statusCode: 400,
        success: false,
        message: "Must be book at least 1 ticket.",
      });
    }

    const event = await bookingService.getEvent(req.body.event_id as number);

    if (event.rowCount === 0) {
      return sendResponse(res, {
        statusCode: 404,
        success: false,
        message: "Event not found",
      });
    }

    let { id, available_seats, price, organizer_id } = event.rows[0];

    if (req.body.tickets_booked > available_seats) {
      return sendResponse(res, {
        statusCode: 400,
        success: false,
        message: "Insufficient seats",
      });
    }

    if (attendee_id === organizer_id) {
      return sendResponse(res, {
        statusCode: 403,
        success: false,
        message: "Organizer cannot book their own events.",
      });
    }

    const eventDate = new Date(event.rows[0].date);
    const today = new Date();

    if(eventDate < today){
      return sendResponse(res, {
        statusCode: 400,
        success: false,
        message: "Cannot book ticket. Event date has already passed.",
      });
    }

    const total_price = req.body.tickets_booked * price;
    available_seats = available_seats - req.body.tickets_booked;

    const result = await bookingService.bookEventTicket(
      attendee_id,
      total_price,
      req.body,
    );

    await bookingService.updateAvailableSeats(
      id as string,
      available_seats as number,
    );

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Tickets booked successfully.",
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

const getUserBookings = async (req: Request, res: Response) => {
  try {
    const user_id = req.user?.id;
    const result = await bookingService.getUserAllBookings(user_id);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Bookings retrieved successfully.",
      data: result.rows,
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 400,
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

const cancelBooking = async (req: Request, res: Response) => {
  try {
    const {id} = req.params;

    const booking = await bookingService.getCancelBooking(id as string);

    if(booking.rowCount === 0){
      return sendResponse(res, {
        statusCode: 404,
        success: false,
        message: "Booking not found",
      });
    }

    if(booking.rows[0].attendee_id !== req.user?.id){
      return sendResponse(res, {
        statusCode: 403,
        success: false,
        message: "You are not the booking owner",
      });
    }

    if(booking.rows[0].status === "cancelled"){
      return sendResponse(res, {
        statusCode: 409,
        success: false,
        message: "Booking status is already cancelled",
      });
    }

    const event = await bookingService.getEvent(booking.rows[0].event_id as number);

    const eventDate = new Date(event.rows[0].date);
    const today = new Date();

    if(eventDate < today){
      return sendResponse(res, {
        statusCode: 400,
        success: false,
        message: "A booking cannot be cancelled after the event has started",
      });
    }

    let { available_seats } = event.rows[0];

    available_seats = available_seats + booking.rows[0].tickets_booked;

    const result = await bookingService.cancelEventBooking(id as string);

    await bookingService.updateAvailableSeats(
      event.rows[0].id as string,
      available_seats as number,
    )

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Booking cancelled successfully.",
      data: result.rows[0],
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 400,
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

export const bookingController = {
  bookTicket,
  getUserBookings,
  cancelBooking,
};

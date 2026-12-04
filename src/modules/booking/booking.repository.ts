import { pool } from "../../config/db";
import type { IBooking } from "./booking.interface";

const getEventQuery = async (payload: IBooking) => {
  const { event_id } = payload;

  const event = await pool.query(
    `
            SELECT * FROM events
            WHERE id=$1
        `,
    [event_id],
  );

  return event;
};

const bookEventTicketQuery = async (
  attendee_id: number,
  total_price: number,
  status: string,
  payload: IBooking,
) => {
  const { event_id, tickets_booked } = payload;

  const bookQuery = await pool.query(
    `
          INSERT INTO bookings (event_id, attendee_id, tickets_booked, total_price, status) VALUES ($1, $2, $3, $4, $5) RETURNING *
      `,
    [event_id, attendee_id, tickets_booked, total_price, status],
  );

  return bookQuery;
};

const updateAvailableSeatsQuery = async (id: string, available_seats: number) => {
  const availableSeats = await pool.query(
    `
            UPDATE events
            SET available_seats = $1
            WHERE id=$2
        `,
    [available_seats, id],
  );

  return availableSeats;
};

export const bookingRepository = {
  getEventQuery,
  bookEventTicketQuery,
  updateAvailableSeatsQuery,
};

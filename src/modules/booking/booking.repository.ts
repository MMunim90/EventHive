import { pool } from "../../config/db";
import type { IBooking } from "./booking.interface";

const getEventQuery = async (id: number) => {

  const event = await pool.query(
    `
            SELECT * FROM events
            WHERE id=$1
        `,
    [id],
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

const updateAvailableSeatsQuery = async (
  id: string,
  available_seats: number,
) => {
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

const getUserBookingQuery = async (user_id: string) => {
  const getBookTicket = await pool.query(
    `
            SELECT bookings.id, 

                   JSON_BUILD_OBJECT('id', events.id, 'title', events.title, 'date', events.date, 'location', events.location) AS event,
                   
                   bookings.tickets_booked, 
                   bookings.total_price, 
                   bookings.status, 
                   bookings.created_at

                   FROM bookings
                   JOIN events ON bookings.event_id=events.id
                   WHERE attendee_id=$1
                   ORDER BY created_at DESC

        `,
    [user_id],
  );

  return getBookTicket;
};

const getCancelBookingQuery = async (id: string) => {
  const getBooking = await pool.query(
    `
      SELECT * 
      FROM bookings
      WHERE id=$1
    `,
    [id],
  );

  return getBooking;
};

const cancelBookingQuery = async (status: string, id: string) => {
  const cancelBook = await pool.query(
    `
      UPDATE bookings
      SET status=$1
      WHERE id=$2
      RETURNING *
    `,
    [status, id],
  );

  return cancelBook;
};

export const bookingRepository = {
  getEventQuery,
  bookEventTicketQuery,
  updateAvailableSeatsQuery,
  getUserBookingQuery,
  getCancelBookingQuery,
  cancelBookingQuery,
};

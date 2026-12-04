import { pool } from "../../config/db";
import type { IEvent, IQuery } from "./event.interface";

const createEventQuery = async (
  payload: IEvent,
  available_seats: number,
  organizer_id: number,
) => {
  const { title, description, category, date, location, total_seats, price } =
    payload;

  const eventQuery = await pool.query(
    `
            INSERT INTO events (title, description, category, date, location, total_seats, available_seats, price, organizer_id) 
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *
        `,
    [
      title,
      description,
      category,
      date,
      location,
      total_seats,
      available_seats,
      price,
      organizer_id,
    ],
  );

  return eventQuery;
};

const getEventQuery = async (query: IQuery) => {
  if (query) {
    const searchQuery = await pool.query(
      `
      SELECT * FROM events 
      WHERE title ILIKE $1 OR description ILIKE $1 
      ORDER BY created_at DESC
    `,
      [`%${query.search ?? ""}%`],
    );

    return searchQuery;
  } else {
    const searchQuery = await pool.query(
      `
      SELECT * FROM events 
      ORDER BY created_at DESC
    `,
    );

    return searchQuery;
  }
};

const getSingleEventQuery = async (id: string) => {
  const getQuery = await pool.query(
    `
      SELECT events.id, 
             events.title, 
             events.description, 
             events.category, 
             events.date, 
             events.location, 
             events.total_seats, 
             events.available_seats, 
             events.price, 
             events.organizer_id, 

             JSON_BUILD_OBJECT('id', users.id, 'name', users.name, 'email', users.email) AS organizer, 
             
             events.created_at, 
             events.updated_at 
             
             FROM events 
             JOIN users ON events.organizer_id=users.id 
             
             WHERE events.id=$1
    `,
    [id],
  );

  return getQuery;
};

const updateEventQuery = async (
  id: string,
  available_seats: number,
  payload: Partial<IEvent>,
) => {
  const { title, description, category, date, location, total_seats, price } =
    payload;

  const updateQuery = await pool.query(
    `
      UPDATE events 
      SET
      title = COALESCE($1, title),
      description = COALESCE($2, description),
      category = COALESCE($3, category),
      date = COALESCE($4, date),
      location = COALESCE($5, location),
      total_seats = COALESCE($6, total_seats),
      available_seats = $7,
      price = COALESCE($8, price),
      updated_at = NOW()
      WHERE id=$9 RETURNING *
    `,
    [
      title ?? null,
      description ?? null,
      category ?? null,
      date ?? null,
      location ?? null,
      total_seats ?? null,
      available_seats,
      price ?? null,
      id,
    ],
  );

  return updateQuery;
};

const getBookingsQuery = async () => {
  const bookingQuery = await pool.query(`
      SELECT event_id, status 
      FROM bookings
    `)

  return bookingQuery;
}

const deleteEventQuery = async (id: string) => {
  const deleteQuery = await pool.query(
    `
      DELETE FROM events WHERE id=$1
    `,
    [id],
  );

  return deleteQuery;
};

export const eventRepository = {
  createEventQuery,
  getEventQuery,
  getSingleEventQuery,
  updateEventQuery,
  getBookingsQuery,
  deleteEventQuery,
};

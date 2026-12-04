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
            INSERT INTO events (title, description, category, date, location, total_seats, available_seats, price, organizer_id) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *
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
      SELECT * FROM events WHERE title ILIKE $1 OR description ILIKE $1 ORDER BY created_at DESC
    `,
      [`%${query.search ?? ""}%`],
    );

    return searchQuery;
  } else {
    const searchQuery = await pool.query(
      `
      SELECT * FROM events ORDER BY created_at DESC
    `,
    );

    return searchQuery;
  }
};

export const eventRepository = {
  createEventQuery,
  getEventQuery,
};

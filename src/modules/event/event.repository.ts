import { pool } from "../../config/db";
import type { IEvent } from "./event.interface";

const createEventQuery = async (payload: IEvent, available_seats: number, organizer_id : number) => {

  const {title, description, category, date, location, total_seats, price} = payload;

  const eventQuery = await pool.query(
    `
            INSERT INTO events (title, description, category, date, location, total_seats, available_seats, price, organizer_id) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *
        `,
    [title, description, category, date, location, total_seats, available_seats, price, organizer_id],
  );

  return eventQuery;
};

export const eventRepository = {
    createEventQuery,
}
import { pool } from "../../config/db";
import type { IUser } from "./auth.interface";

const createUserQuery = async (payload: IUser, hashedPassword: string) => {
  const { name, email, role } = payload;

  await pool.query(
    `
        INSERT INTO users(name, email, password, role) VALUES ($1, $2, $3, COALESCE($4, 'attendee')) RETURNING *
    `,
    [name, email, hashedPassword, role],
  );
};

export const authRepository = {
  createUserQuery,
};

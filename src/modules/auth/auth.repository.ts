import { pool } from "../../config/db";
import type { IAuth, IUser } from "./auth.interface";

const createUserQuery = async (payload: IUser, hashedPassword: string) => {
  const { name, email, role } = payload;

  const query_result = await pool.query(
    `
        INSERT INTO users(name, email, password, role) VALUES ($1, $2, $3, COALESCE($4, 'attendee')) RETURNING *
    `,
    [name, email, hashedPassword, role],
  );

  return query_result;
};

const loginUserQuery = async (payload: IAuth) => {
  const { email } = payload;

  const login_query_result = await pool.query(
    `
      SELECT * FROM users 
      WHERE email=$1
    `,
    [email],
  );

  // console.log(login_query_result);

  return login_query_result;
};

export const authRepository = {
  createUserQuery,
  loginUserQuery,
};

import bcrypt from "bcryptjs";
import type { IAuth, IUser } from "./auth.interface";
import { authRepository } from "./auth.repository";
import config from "../../config/env";
import jwt from "jsonwebtoken";

const createUserIntoDB = async (payload: IUser) => {
  const { password } = payload;

  const hashPassword = await bcrypt.hash(password, 10);

  const result = await authRepository.createUserQuery(payload, hashPassword);

  // console.log(result);

  delete result.rows[0].password;
  return result;
};

const loginUserIntoDB = async (payload: IAuth) => {
  const { password } = payload;

  const user = await authRepository.loginUserQuery(payload);

  // console.log(user);

  const currentUser = user.rows[0];

  if (user.rowCount === 0) {
    throw new Error("Invalid credentials.");
  }

  const matchPassword = await bcrypt.compare(password, currentUser.password);

  if (!matchPassword) {
    throw new Error("Invalid credentials.");
  }

  const jwtPayload = {
    id: currentUser.id,
    name: currentUser.name,
    email: currentUser.email,
    role: currentUser.role,
  };

  // console.log(jwtPayload);

  const SECRET_KEY = config.secret_key;
  const EXPIRES_IN = config.expires_in;

  // console.log(EXPIRES_IN);

  const accessToken = jwt.sign(jwtPayload, SECRET_KEY, {
    expiresIn: EXPIRES_IN,
  });

  delete currentUser.password;
  delete currentUser.created_at;
  delete currentUser.updated_at;

  return { token: accessToken, user: currentUser };
};

export const authService = {
  createUserIntoDB,
  loginUserIntoDB,
};

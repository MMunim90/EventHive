import bcrypt from "bcryptjs";
import type { IUser } from "./auth.interface";
import { authRepository } from "./auth.repository";

const createUserIntoDB = async (payload: IUser) => {
  const { password } = payload;

  const hashPassword = await bcrypt.hash(password, 10);

  const result = await authRepository.createUserQuery(payload, hashPassword);

  console.log(result);

  //   delete result.rows[0].password;
  return result;
};

export const authService = {
    createUserIntoDB,
}
import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import type { Role } from "../types";
import sendResponse from "../utils/sendResponse";
import config from "../config/env";
import { pool } from "../config/db";

const auth = (...roles: Role[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const token = req.headers.authorization;
      // console.log(token);

      if (!token) {
        return sendResponse(res, {
          statusCode: 401,
          success: false,
          message: "Missing/Invalid token.",
        });
      }

      const decode = jwt.verify(
        token as string,
        config.secret_key,
      ) as JwtPayload;

      const user = await pool.query(
        `
            SELECT * FROM users WHERE email=$1
        `,
        [decode.email],
      );

      if (user.rowCount === 0){
         return sendResponse(res, {
          statusCode: 404,
          success: false,
          message: "User not found.",
        });
      }

      if(roles.length > 0 && !roles.includes(user.rows[0].role)) {
        return sendResponse(res, {
          statusCode: 403,
          success: false,
          message: "Caller is not an organizer",
        });
      }

      req.user = decode;

      next();
    } catch (error) {
      next(error);
    }
  };
};

export default auth;

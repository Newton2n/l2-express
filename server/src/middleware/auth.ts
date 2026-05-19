import type { NextFunction, Request, Response, Router } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config/dotenv";
import { pool } from "../db";
import type { ROLES } from "../types";

const auth = (role: ROLES[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    console.log("role", role);
    try {
      const authToken = req.headers?.authorization;

      if (!authToken) {
        res.status(401).json({
          success: false,
          message: "No authorization token please log in",
          error: true,
        });
      }

      const verify = jwt.verify(
        authToken as string,
        config.jwt_key as string,
      ) as JwtPayload;

      if (!role.includes(verify.role)) {
        res.status(403).json({
          success: false,
          message: "Forbidden !! User has no access",
        });
      }

      console.log("jwt ", verify);
      const checkUserStatus = await pool.query(
        `SELECT * FROM users
          WHERE email =$1
          `,
        [verify.email],
      );
      delete checkUserStatus.rows[0].password;

      if (checkUserStatus.rows.length === 0) {
        res.status(401).json({
          success: false,
          message: "User not found",
        });
      }

      req.user = verify; // add user obj into req object

      next();
    } catch (error) {
      res.status(401).json({
        success: false,
        message: "Server error",
        error: error,
      });
    }
  };
};

export default auth;

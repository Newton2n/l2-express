import { pool } from "../../../db/index";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import config from "../../../config/dotenv";
export const loginIntoDb = async (payload: {
  email: string;
  password: string;
}) => {
  const { email, password } = payload;

  const checkEmailQuery = await pool.query(
    `
    SELECT * FROM users 
    WHERE email = $1
    `,
    [email],
  );

  if (checkEmailQuery.rows.length === 0) {
    throw new Error("Invalid credentials");
  }

  const user = checkEmailQuery.rows[0];

  const checkPass = await bcrypt.compare(password, user.password);

  if (!checkPass) {
    throw new Error("Invalid credentials");
  }

  const jwtPayload = {
    id: user?.id,
    name: user?.name,
    email: user?.email,
    age: user?.age,
    role: user?.role,
    isActive: user.is_active,
  };
  const accessToken = jwt.sign(jwtPayload, config.jwt_key as string, {
    expiresIn: "1h",
  });

  return { accessToken };
};

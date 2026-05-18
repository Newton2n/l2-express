import bcrypt from "bcryptjs";
import { pool } from "../../db";

export const checkPassword = async (payload: {
  user_id: string;
  email: string;
  password: string;
}): Promise<boolean> => {
  const { user_id, email, password } = payload;
  const getUserInfo = await pool.query(
    `SELECT * FROM users
    WHERE  id =$1
    `,
    [user_id],
  );


  if (!getUserInfo.rows[0]) {
    throw new Error("invalid credential");
  }

  const user = getUserInfo.rows[0];

  const checkPassword = await bcrypt.compare(password, user.password);

  return checkPassword;
};

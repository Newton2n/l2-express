import { pool } from "../../db";
import { type Profile } from "./profile-interface";
export const createProfileIntoDd = async (payload: Profile) => {
  const { user_id, bio, phone, gender } = payload;
  console.log(user_id, bio, phone, gender);

  const checkUser = await pool.query(
    `
    SELECT * FROM users 
    WHERE id = $1
    `,
    [user_id],
  );

  if (checkUser.rows.length === 0) {
    throw new Error("Invalid credential");
  }

  const createProfileResponse = await pool.query(
    `
    INSERT INTO profiles ( user_id,bio, phone, gender) 
    VALUES ($1,$2,$3,$4)
   RETURNING *
    `,
    [user_id, bio, phone, gender],
  );

  console.log("Check user availability", checkUser.rows[0]);
  console.log("create user response", createProfileResponse);
  return createProfileResponse.rows[0];
};

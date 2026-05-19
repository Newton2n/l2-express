import { pool } from "../../db";
import { type IUser } from "./user-interface";
import bcrypt from "bcryptjs";

//create user into users table into db
export const createUserIntoDb = async (payload: IUser) => {
  const { name, email, password, age ,role} = payload;

  const hashPassword = await bcrypt.hash(password, 10);

  const result = await pool.query(
    `
    INSERT INTO users (name,email,password,age,role)
    VALUES($1,$2,$3,$4,COALESCE($5,'user'))
    RETURNING *
    `,
    [name, email, hashPassword, age,role],
  );

  if (result.rows.length === 0) {
    throw new Error("Can not create user");
  }

  delete result.rows[0].password; // * remove password before returning

  return result;
};

// get all user from db
export const getAllUserFromDb = async () => {
  const response = await pool.query(`
SELECT name, email, age, is_active, created_at, updated_at FROM users
  `);

  return response;
};

//get single user from db
export const getSingleUserFromDb = async (id: string) => {
  const response = await pool.query(
    `
    SELECT * FROM users
    WHERE id = $1
    `,
    [id],
  );

  if (response.rows.length === 0) {
    throw new Error("Invalid credential");
  }

  delete response.rows[0].password; // * remove password before returning
  return response;
};

//update user into db

export const updateUserIntoDb = async (payload: Partial<IUser>, id: string) => {
  const { name, email, password, age } = payload;

  const hashedPassword = password ? await bcrypt.hash(password, 10) : null;

  const response = await pool.query(
    `
    UPDATE users
    SET 
    name = COALESCE($1, name),
    email = COALESCE($2, email),
    password =COALESCE($3, password),
    age = COALESCE($4, age)
    WHERE id = $5
    RETURNING *
    `,
    [name, email, hashedPassword, age, id],
  );
  if (response.rows.length === 0) {
    throw new Error("Could not update credential");
  }

  delete response.rows[0].password;
  return response;
};

//delete user from db

export const deleteUserFromDb = async (id: string) => {
  const response = await pool.query(
    `
      DELETE FROM users
      WHERE id = $1;
      `,
    [id],
  );

  return response;
};

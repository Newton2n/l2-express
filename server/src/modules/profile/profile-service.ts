import { pool } from "../../db";
import { type Profile } from "./profile-interface";
import { checkPassword } from "../shared/check-password";


//create profile into db
export const createProfileIntoDd = async (payload: Profile) => {
  const { user_id, bio, phone, gender } = payload;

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

  return createProfileResponse.rows[0];
};


//update profile info into db
export const updateProfileIntoDb = async (payload: Partial<Profile>) => {
  const { user_id, bio, phone, gender } = payload;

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

  const updateProfile = await pool.query(
    `
    UPDATE profiles 
    SET bio =$1 ,phone =$2,gender=$3
    WHERE user_id =$4
    RETURNING *
    `,
    [bio, phone, gender, user_id],
  );


  if (!updateProfile.rows[0]) {
    throw new Error("Profile has not created yet");
  }

  return updateProfile.rows[0];
};



// delete profile from db
export const deleteProfileIntoDb = async (payload: {
  user_id: string;
  email: string;
  password: string;
}) => {
  const { user_id, email, password } = payload;
  const authenticatePass = await checkPassword({ user_id, email, password });

  if (!authenticatePass) {
    throw new Error("Invalid credential");
  }

  const deleteProfile = await pool.query(
    `
    DELETE FROM profiles
    WHERE user_id =$1
    `,
    [user_id],
  );


  if (deleteProfile?.rowCount === 0) {
    throw new Error("invalid credential");
  }

  return deleteProfile?.rows[0];
};


//get profile info from db
export const getProfileFromDb = async (userId: string) => {
  const response = await pool.query(
    `
  SELECT * FROM profiles
  WHERE user_id = $1
  `,
    [userId],
  );

  if (response.rows.length === 0) {
    throw new Error("profile is not available");
  }

  return response.rows[0];
};

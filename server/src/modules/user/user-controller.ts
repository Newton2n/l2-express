import type { Request, Response } from "express";
import {
  createUserIntoDb,
  deleteUserFromDb,
  getAllUserFromDb,
  getSingleUserFromDb,
  updateUserIntoDb,
} from "./user-service";

// create user controller
export const createUser = async (req: Request, res: Response) => {
  try {


    const result = await createUserIntoDb(req.body);
    res
      .status(201)
      .json({ message: "User created successfully", data: result.rows[0] });
  } catch (error: any) {
    res.status(500).json({ message: error.message, error: error });
  }
};

//get all user
export const getAllUser = async (req: Request, res: Response) => {

  console.log("user object ",req.user)
  try {
    const response = await getAllUserFromDb();
    res.status(200).json({
      success: true,
      message: "Data retrieve successfully",
      data: response.rows,
    });

  } catch (error: any) {
    res
      .status(500)
      .json({ success: false, message: error.message, error: error });
  }
};

//get single user
export const getSingleUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const response = await getSingleUserFromDb(id as string);

    res.status(202).json({
      success: true,
      message: "user info data retrieve successfully",
      data: response.rows[0],
    });
  } catch (error: any) {
    res
      .status(404)
      .json({ success: false, message: error.message, error: error });
  }
};

//update user

export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const { name, email, password, age } = req.body;

    const response = await updateUserIntoDb(
      { name, email, password, age },
      id as string,
    );


    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: response.rows[0],
    });
  } catch (error: any) {
    res
      .status(404)
      .json({ success: false, message: error.message, error: error });
  }
};

// delete user
export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const response = await deleteUserFromDb(id as string);

    
    if (response.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "user not found",
        data: null,
      });
    }
    res.status(200).json({
      success: true,
      message: "User deleted successfully",
      data: response.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Can not delete user",
      error :error,
      data: {},
    });
  }
};

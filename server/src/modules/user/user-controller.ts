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
    const { name, email, password, age } = req.body;

    console.log(name, email, password, age);

    const result = await createUserIntoDb(req.body);
    console.log("result", result.rows[0]);
    res
      .status(201)
      .json({ message: "User created successfully", data: result.rows[0] });
  } catch (error: any) {
    res.status(500).json({ message: error.message, error: error });
  }
};

//get all user
export const getAllUser = async (req: Request, res: Response) => {
  try {
    const response = await getAllUserFromDb();
    res.status(202).json({
      success: true,
      message: "Data retrieve successfully",
      data: response.rows,
    });

    console.log(response.rows);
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

    if (response.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "user not found",
        data: null,
      });
    }

    res.status(202).json({
      success: true,
      message: "user info data retrieve successfully",
      data: response.rows[0],
    });
    console.log("user info by id single", response);
  } catch (error: any) {
    res
      .status(500)
      .json({ success: false, message: error.message, error: error });
  }
};

//update user

export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const { name, email, password, age } = req.body;
    console.log(name, id, email, password, age);

    const response = await updateUserIntoDb(
      { name, email, password, age },
      id as string,
    );

    console.log("response", response);

    if (response.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "user not found",
        data: null,
      });
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: response.rows[0],
    });
  } catch (error: any) {
    res
      .status(500)
      .json({ success: false, message: error.message, error: error });
  }
};

// delete user
export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    console.log(id);
    const response = await deleteUserFromDb(id as string);

    console.log(response);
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
    console.log(error);
  }
};

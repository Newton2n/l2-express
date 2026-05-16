import { Router } from "express";
import {
  createUser,
  getAllUser,
  getSingleUser,
  updateUser,
  deleteUser,
} from "./user-controller";
export const userRoute = Router();

//create user
userRoute.post("/", createUser);

// get all user from a table
userRoute.get("/", getAllUser);

//get single user by id
userRoute.get("/:id", getSingleUser);

// update user
userRoute.patch("/:id", updateUser);

//delete user]
userRoute.delete("/:id", deleteUser);

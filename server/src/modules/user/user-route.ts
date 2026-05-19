import { Router } from "express";
import {
  createUser,
  getAllUser,
  getSingleUser,
  updateUser,
  deleteUser,
} from "./user-controller";
import app from "../../app";
import auth from "../../middleware/auth";
import { USER_ROLE } from "../../types";
export const userRoute = Router();

//create user
userRoute.post("/", createUser);



// get all user from a table
userRoute.get("/", auth([USER_ROLE.admin, USER_ROLE.moderator]), getAllUser);

//get single user by id
userRoute.get("/:id", getSingleUser);

// update user
userRoute.patch("/:id", updateUser);

//delete user
userRoute.delete("/:id", deleteUser);

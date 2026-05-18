import { Router } from "express";
import {
  createProfile,
  deleteProfile,
  getProfile,
  updateProfile,
} from "./profile-controller";

export const profileRoute = Router();

profileRoute.get("/:id", getProfile);
profileRoute.post("/:id", createProfile);
profileRoute.patch("/:id", updateProfile);
profileRoute.delete("/:id", deleteProfile);

import { Router } from "express";
import { loginController } from "./login-controller";

export const authRoute = Router();


authRoute.post("/",loginController,)

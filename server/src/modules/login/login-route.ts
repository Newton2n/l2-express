import { Router } from "express";
import { loginController } from "./login-controller";

export const loginRoute = Router();


loginRoute.post("/",loginController,)

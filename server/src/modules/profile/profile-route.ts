import { Router } from "express";
import { createProfile } from "./profile-controller";

export const profileRoute = Router() ;


profileRoute.post("/",createProfile)
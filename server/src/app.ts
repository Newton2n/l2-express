import express, {
  type Application,
  type Request,
  type Response,
} from "express";
export const app: Application = express();
import { userRoute } from "./modules/user/user-route";
import { authRoute } from "./modules/auth/login/login-route";
import { profileRoute } from "./modules/profile/profile-route";

app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    message: "Home route",
  });
});

app.use("/api/users", userRoute);
app.use("/api/profiles", profileRoute);
app.use("/api/login", authRoute);

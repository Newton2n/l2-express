import express, {
  type Application,
  type Request,
  type Response,
} from "express";
export const app: Application = express();
import { userRoute } from "./modules/user/user-route";

app.use(express.json());
app.use(express.text());
app.use(express.urlencoded());

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    message: "Home route",
  });
});

app.use("/api/users", userRoute);








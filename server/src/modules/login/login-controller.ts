import { type Response, type Request } from "express";
import { loginIntoDb } from "./login-service";
export const loginController = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  try {
    const response = await loginIntoDb({ email, password });

    res.status(200).json({
      success: true,
      message: "User get successfull",
      res: response,
    });
  } catch (error: any) {
    res.status(404).json({
      success: false,
      message: error.message,
      error: error,
    });
  }
};

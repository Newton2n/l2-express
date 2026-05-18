import { type Response, type Request } from "express";
import { loginIntoDb } from "./login-service";
export const loginController = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  // Input validation
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required",
    });
  }

  try {
    const response = await loginIntoDb({ email, password });

    res.status(200).json({
      success: true,
      message: "Login successful",
      res: response,
    });
  } catch (error: any) {
    res.status(401).json({
      success: false,
      message: error.message,
      error: error,
    });
  }
};

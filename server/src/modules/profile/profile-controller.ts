import type { Response, Request } from "express";
import { createProfileIntoDd } from "./profile-service";
export const createProfile = async (req: Request, res: Response) => {
  try {
    const response = await createProfileIntoDd(req.body);
    res.status(200).json({
      success: true,
      message: "User get successful",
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

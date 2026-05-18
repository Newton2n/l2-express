import type { Response, Request } from "express";
import {
  createProfileIntoDd,
  deleteProfileIntoDb,
  getProfileFromDb,
  updateProfileIntoDb,
} from "./profile-service";

//create profile
export const createProfile = async (req: Request, res: Response) => {
  try {
    const { id: user_id } = req.params;
    const response = await createProfileIntoDd({ user_id, ...req.body });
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

//update profile
export const updateProfile = async (req: Request, res: Response) => {
  try {
    const { id: user_id } = req.params;
    const response = await updateProfileIntoDb({ user_id, ...req.body });
    res.status(200).json({
      success: true,
      message: "User updated successful",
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


//delete profile
export const deleteProfile = async (req: Request, res: Response) => {
  try {
    const { id: user_id } = req.params;
    const response = await deleteProfileIntoDb({ user_id, ...req.body });
    res.status(200).json({
      success: true,
      message: "User deleted successful",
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


//get Profile
export const getProfile = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const response = await getProfileFromDb(id as string);
    res.status(200).json({
      success: true,
      message: "Profile retrieve successful",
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

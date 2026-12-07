import type { Request, Response } from "express";
import userModel from "../models/user.model.js";

export const getAdmin = async (req: Request, res: Response) => {
  try {
    const adminId = req?.admin?._id;
    const admin = await userModel.findById(adminId);
    res.status(200).json({ admin });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

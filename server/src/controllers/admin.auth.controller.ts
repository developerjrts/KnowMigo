import type { Request, Response } from "express";
import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import createSessionCode from "../configs/sessioncode.js";
import { isProduction } from "../index.js";

export const login = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    const admin = await userModel.findOne({ username }).select("+password");

    if (!admin) {
      return res.status(404).json({
        message: "Invalid username",
        status: false,
      });
    }

    if (admin.role !== "admin") {
      return res.status(401).json({
        message: "Access denied",
        status: false,
      });
    }

    const checkPassword = await bcrypt.compare(password, admin.password);

    if (!checkPassword) {
      return res.status(402).json({
        message: "Invliad credentials",
        status: false,
      });
    }

    const session_code = createSessionCode(admin._id.toString());

    res.cookie("session_code", session_code, {
      maxAge: 30 * 24 * 60 * 60 * 1000,
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
      domain: isProduction ? ".amdevjrts.com" : undefined,
      path: "/",
    });

    res.status(201).json({
      message: "Signed In",
      status: true,
      session_code,
    });
  } catch (error) {
    console.log(error);
    res.status(501).json({
      status: false,
      message: "Something went wrong.",
    });
  }
};

export const test = async (req: Request, res: Response) => {
  try {
    res.status(201).json({
      message: "Working",
      status: true,
    });
  } catch (error) {
    console.log(error);
  }
};

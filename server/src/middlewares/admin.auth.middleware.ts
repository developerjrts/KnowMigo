import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import userModel from "../models/user.model.js";

interface JwtPayload {
  id: string;
}

const protectAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const session_code = req.cookies?.session_code;

    if (!session_code) {
      return res.status(401).json({
        message: "Admin session expired. Please sign in again.",
        status: false,
      });
    }

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      return res.status(500).json({
        message: "JWT secret is not configured.",
        status: false,
      });
    }

    const decode = jwt.verify(session_code, jwtSecret) as JwtPayload;

    const admin = await userModel.findById(decode.id);

    if (!admin || admin.role !== "admin") {
      return res.status(403).json({
        message: "Admin access denied.",
        status: false,
      });
    }

    req.admin = admin;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired admin session.",
      status: false,
    });
  }
};

export default protectAdmin;

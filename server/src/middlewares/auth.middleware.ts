import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import userModel from "../models/user.model.js";

interface JwtPayload {
  id: string;
}

const protect = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const session_code = req.cookies?.session_code;

    console.log({ session_code });

    if (!session_code) {
      return res.status(401).json({
        message: "Session expired please sign in again.",
        status: false,
      });
    }

    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
      return res.status(500).json({
        message: "JWT secret is not configured",
        status: false,
      });
    }

    console.log({ jwtSecret });

    const decode = jwt.verify(session_code, jwtSecret) as JwtPayload;

    console.log({ decode });

    const user = await userModel.findById(decode.id);

    console.log({ user });

    if (!user) {
      return res.status(401).json({
        message: "Invalid session code",
        status: false,
      });
    }

    req.user = user;

    next();
  } catch (error) {
    console.log(error);
    return res.status(401).json({
      message: "Invalid or expired session. Please sign in again.",
      status: false,
    });
  }
};

export default protect;

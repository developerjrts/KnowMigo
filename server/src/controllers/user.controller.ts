import type { Request, Response } from "express";

type AuthenticatedRequest = Request & {
  user?: any;
};

export const getUser = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const user = req.user;

    if (!user) {
      return res.status(404).json({
        message: "Invalid session code",
        status: false,
      });
    }

    res.status(200).json({
      user,
      status: true,
    });
  } catch (error) {
    console.log(error);
    res.status(501).json({
      message: "Something went wrong",
      status: false,
    });
  }
};

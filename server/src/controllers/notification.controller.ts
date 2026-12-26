import type { Request, Response } from "express";
import mongoose from "mongoose";

import notificationModel from "../models/notification.model.js";

type AuthenticatedRequest = Request & {
  user?: {
    _id: mongoose.Types.ObjectId;
  };
};

// GET /notifications
export const getNotifications = async (
  req: AuthenticatedRequest,
  res: Response,
) => {
  try {
    const userId = req.user?._id;

    if (!userId) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized.",
      });
    }

    const requestedPage = Number.parseInt(
      typeof req.query.page === "string" ? req.query.page : "1",
      10,
    );

    const requestedLimit = Number.parseInt(
      typeof req.query.limit === "string" ? req.query.limit : "10",
      10,
    );

    const page =
      Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;

    const limit =
      Number.isFinite(requestedLimit) && requestedLimit > 0
        ? Math.min(requestedLimit, 50)
        : 10;

    const skip = (page - 1) * limit;

    const [notifications, total, unreadCount] = await Promise.all([
      notificationModel
        .find({ recipient: userId })
        .populate("sender", "name username avatar")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),

      notificationModel.countDocuments({ recipient: userId }),

      notificationModel.countDocuments({
        recipient: userId,
        isRead: false,
      }),
    ]);

    return res.status(200).json({
      status: true,
      message: "Notifications fetched successfully.",
      notifications,
      unreadCount,
      pagination: {
        currentPage: page,
        limit,
        totalNotifications: total,
        totalPages: Math.ceil(total / limit),
        hasNextPage: page * limit < total,
        hasPreviousPage: page > 1,
      },
    });
  } catch (error) {
    console.error("Get notifications error:", error);

    return res.status(500).json({
      status: false,
      message: "Unable to fetch notifications.",
    });
  }
};

// PATCH /notifications/:notificationId/read
export const markNotificationAsRead = async (
  req: AuthenticatedRequest,
  res: Response,
) => {
  try {
    const userId = req.user?._id;
    const { notificationId } = req.params;

    if (!userId) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized.",
      });
    }

    if (
      typeof notificationId !== "string" ||
      !mongoose.Types.ObjectId.isValid(notificationId)
    ) {
      return res.status(400).json({
        status: false,
        message: "Invalid notification ID.",
      });
    }

    const notification = await notificationModel.findOneAndUpdate(
      {
        _id: notificationId,
        recipient: userId,
      },
      {
        $set: {
          isRead: true,
          readAt: new Date(),
        },
      },
      { new: true },
    );

    if (!notification) {
      return res.status(404).json({
        status: false,
        message: "Notification not found.",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Notification marked as read.",
      notification,
    });
  } catch (error) {
    console.error("Mark notification as read error:", error);

    return res.status(500).json({
      status: false,
      message: "Unable to update notification.",
    });
  }
};

// PATCH /notifications/read-all
export const markAllNotificationsAsRead = async (
  req: AuthenticatedRequest,
  res: Response,
) => {
  try {
    const userId = req.user?._id;

    if (!userId) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized.",
      });
    }

    await notificationModel.updateMany(
      {
        recipient: userId,
        isRead: false,
      },
      {
        $set: {
          isRead: true,
          readAt: new Date(),
        },
      },
    );

    return res.status(200).json({
      status: true,
      message: "All notifications marked as read.",
    });
  } catch (error) {
    console.error("Mark all notifications as read error:", error);

    return res.status(500).json({
      status: false,
      message: "Unable to update notifications.",
    });
  }
};

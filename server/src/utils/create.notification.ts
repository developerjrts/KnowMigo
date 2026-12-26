import mongoose from "mongoose";
import notificationModel from "../models/notification.model.js";

interface CreateNotificationParams {
  recipient: mongoose.Types.ObjectId | string;
  sender?: mongoose.Types.ObjectId | string | null;
  type:
    | "exchange_request"
    | "request_accepted"
    | "request_rejected"
    | "new_message"
    | "session_scheduled"
    | "session_completed"
    | "system";
  title: string;
  message: string;
  link?: string;
  relatedRequest?: mongoose.Types.ObjectId | string | null;
}

const createNotification = async ({
  recipient,
  sender = null,
  type,
  title,
  message,
  link = "/dashboard/notifications",
  relatedRequest = null,
}: CreateNotificationParams) => {
  try {
    await notificationModel.create({
      recipient,
      sender,
      type,
      title,
      message,
      link,
      relatedRequest,
    });
  } catch (error) {
    // A notification failure should not fail the main operation.
    console.error("Create notification error:", error);
  }
};

export default createNotification;

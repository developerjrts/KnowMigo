
import mongoose, {
  type HydratedDocument,
  type InferSchemaType,
} from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    type: {
      type: String,
      enum: [
        "exchange_request",
        "request_accepted",
        "request_rejected",
        "new_message",
        "session_scheduled",
        "session_completed",
        "system",
      ],
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
      maxLength: 100,
    },

    message: {
      type: String,
      required: true,
      trim: true,
      maxLength: 300,
    },

    link: {
      type: String,
      default: "/dashboard/notifications",
    },

    relatedRequest: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ExchangeRequest",
      default: null,
    },

    isRead: {
      type: Boolean,
      default: false,
    },

    readAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

notificationSchema.index({
  recipient: 1,
  isRead: 1,
  createdAt: -1,
});

export type INotification = HydratedDocument<
  InferSchemaType<typeof notificationSchema>
>;

const notificationModel = mongoose.model(
  "Notification",
  notificationSchema,
);

export default notificationModel;
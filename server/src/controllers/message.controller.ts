import type { Request, Response } from "express";
import mongoose from "mongoose";

import messageModel from "../models/message.model.js";
import exchangeRequestModel from "../models/exchangeRequest.model.js";

type AuthenticatedRequest = Request & {
  user?: {
    _id: mongoose.Types.ObjectId;
  };
};

const isValidId = (id: unknown): id is string =>
  typeof id === "string" && mongoose.Types.ObjectId.isValid(id);

const getAcceptedRequest = async (
  exchangeRequestId: string,
  userId: mongoose.Types.ObjectId,
) => {
  return exchangeRequestModel.findOne({
    _id: exchangeRequestId,
    status: "accepted",
    $or: [{ requester: userId }, { recipient: userId }],
  });
};

// GET /messages/conversations
export const getConversations = async (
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

    const requests = await exchangeRequestModel
      .find({
        status: "accepted",
        $or: [{ requester: userId }, { recipient: userId }],
      })
      .populate("requester", "name username avatar")
      .populate("recipient", "name username avatar")
      .populate("skillToLearn", "name slug icon")
      .populate("skillOffered", "name slug icon")
      .sort({ updatedAt: -1 })
      .lean();

    const conversations = await Promise.all(
      requests.map(async (request: any) => {
        const partner =
          request.requester._id.toString() === userId.toString()
            ? request.recipient
            : request.requester;

        const [lastMessage, unreadCount] = await Promise.all([
          messageModel
            .findOne({ exchangeRequest: request._id })
            .sort({ createdAt: -1 })
            .populate("sender", "name username avatar")
            .lean(),

          messageModel.countDocuments({
            exchangeRequest: request._id,
            recipient: userId,
            readAt: null,
          }),
        ]);

        return {
          exchangeRequest: request,
          partner,
          lastMessage,
          unreadCount,
        };
      }),
    );

    conversations.sort((a, b) => {
      const aDate = a.lastMessage?.createdAt
        ? new Date(a.lastMessage.createdAt).getTime()
        : new Date(a.exchangeRequest.createdAt).getTime();

      const bDate = b.lastMessage?.createdAt
        ? new Date(b.lastMessage.createdAt).getTime()
        : new Date(b.exchangeRequest.createdAt).getTime();

      return bDate - aDate;
    });

    return res.status(200).json({
      status: true,
      message: "Conversations fetched successfully.",
      conversations,
    });
  } catch (error) {
    console.error("Get conversations error:", error);

    return res.status(500).json({
      status: false,
      message: "Unable to fetch conversations.",
    });
  }
};

// GET /messages/:exchangeRequestId
export const getMessages = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user?._id;
    const { exchangeRequestId } = req.params;

    if (!userId) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized.",
      });
    }

    if (!isValidId(exchangeRequestId)) {
      return res.status(400).json({
        status: false,
        message: "Invalid exchange request ID.",
      });
    }

    const exchangeRequest = await getAcceptedRequest(exchangeRequestId, userId);

    if (!exchangeRequest) {
      return res.status(404).json({
        status: false,
        message: "Accepted exchange conversation not found.",
      });
    }

    // Mark messages received by the current user as read.
    await messageModel.updateMany(
      {
        exchangeRequest: exchangeRequest._id,
        recipient: userId,
        readAt: null,
      },
      {
        $set: { readAt: new Date() },
      },
    );

    const messages = await messageModel
      .find({ exchangeRequest: exchangeRequest._id })
      .populate("sender", "name username avatar")
      .sort({ createdAt: 1 })
      .lean();

    return res.status(200).json({
      status: true,
      message: "Messages fetched successfully.",
      messages,
    });
  } catch (error) {
    console.error("Get messages error:", error);

    return res.status(500).json({
      status: false,
      message: "Unable to fetch messages.",
    });
  }
};

// POST /messages/:exchangeRequestId
export const sendMessage = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user?._id;
    const { exchangeRequestId } = req.params;
    const { content } = req.body;

    if (!userId) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized.",
      });
    }

    if (!isValidId(exchangeRequestId)) {
      return res.status(400).json({
        status: false,
        message: "Invalid exchange request ID.",
      });
    }

    if (
      typeof content !== "string" ||
      !content.trim() ||
      content.trim().length > 2000
    ) {
      return res.status(400).json({
        status: false,
        message: "Message must contain 1–2000 characters.",
      });
    }

    const exchangeRequest = await getAcceptedRequest(exchangeRequestId, userId);

    if (!exchangeRequest) {
      return res.status(404).json({
        status: false,
        message: "Accepted exchange conversation not found.",
      });
    }

    const recipient =
      exchangeRequest.requester.toString() === userId.toString()
        ? exchangeRequest.recipient
        : exchangeRequest.requester;

    const message = await messageModel.create({
      exchangeRequest: exchangeRequest._id,
      sender: userId,
      recipient,
      content: content.trim(),
    });

    const populatedMessage = await messageModel
      .findById(message._id)
      .populate("sender", "name username avatar")
      .lean();

    return res.status(201).json({
      status: true,
      message: "Message sent successfully.",
      data: populatedMessage,
    });
  } catch (error) {
    console.error("Send message error:", error);

    return res.status(500).json({
      status: false,
      message: "Unable to send message.",
    });
  }
};

import type { Request, Response } from "express";
import mongoose from "mongoose";
import createNotification from "../utils/create.notification.js";

import exchangeRequestModel, {
  type IExchangeRequest,
} from "../models/exchangeRequest.model.js";
import userModel from "../models/user.model.js";
import skillModel from "../models/skill.model.js";

type AuthenticatedRequest = Request & {
  user?: {
    _id: mongoose.Types.ObjectId;
  };
};

// --------------------------------------------------
// CREATE EXCHANGE REQUEST
// POST /requests
// --------------------------------------------------

export const createExchangeRequest = async (
  req: AuthenticatedRequest,
  res: Response,
) => {
  try {
    const requesterId = req.user?._id;

    if (!requesterId) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized. Please sign in again.",
      });
    }

    const { recipientId, skillToLearn, skillOffered, message } = req.body;

    // Validate required IDs.
    if (
      typeof recipientId !== "string" ||
      typeof skillToLearn !== "string" ||
      typeof skillOffered !== "string" ||
      !mongoose.Types.ObjectId.isValid(recipientId) ||
      !mongoose.Types.ObjectId.isValid(skillToLearn) ||
      !mongoose.Types.ObjectId.isValid(skillOffered)
    ) {
      return res.status(400).json({
        status: false,
        message: "Please provide valid recipient and skill IDs.",
      });
    }

    // Validate message.
    if (
      message !== undefined &&
      (typeof message !== "string" || message.trim().length > 500)
    ) {
      return res.status(400).json({
        status: false,
        message: "Message must be a string with a maximum of 500 characters.",
      });
    }

    // Prevent requesting an exchange with yourself.
    if (requesterId.toString() === recipientId) {
      return res.status(400).json({
        status: false,
        message: "You cannot send an exchange request to yourself.",
      });
    }

    // Fetch both students.
    const [requester, recipient] = await Promise.all([
      userModel.findOne({
        _id: requesterId,
        isVerified: true,
        visibility: "public",
        accountStatus: "active",
      }),

      userModel.findOne({
        _id: recipientId,
        isVerified: true,
        visibility: "public",
        accountStatus: "active",
      }),
    ]);

    if (!requester) {
      return res.status(403).json({
        status: false,
        message: "Your account is not eligible to send requests.",
      });
    }

    if (!recipient) {
      return res.status(404).json({
        status: false,
        message: "Recipient not found or unavailable.",
      });
    }

    // Prevent selecting the same skill for both sides.
    if (skillToLearn === skillOffered) {
      return res.status(400).json({
        status: false,
        message: "Choose different skills for learning and offering.",
      });
    }

    // Verify that the requester offers the selected skill.
    const requesterOffersSkill = requester.skillsOffered.some(
      (id) => id.toString() === skillOffered,
    );

    if (!requesterOffersSkill) {
      return res.status(400).json({
        status: false,
        message: "You must add the offered skill to your profile first.",
      });
    }

    // Verify that the recipient offers the requested skill.
    const recipientOffersSkill = recipient.skillsOffered.some(
      (id) => id.toString() === skillToLearn,
    );

    if (!recipientOffersSkill) {
      return res.status(400).json({
        status: false,
        message: "The recipient does not offer the selected learning skill.",
      });
    }

    // Verify that both skills are approved and available.
    const validSkillsCount = await skillModel.countDocuments({
      _id: {
        $in: [skillToLearn, skillOffered],
      },
      status: "approved",
    });

    if (validSkillsCount !== 2) {
      return res.status(400).json({
        status: false,
        message: "One or both selected skills are unavailable.",
      });
    }

    // Prevent duplicate pending requests for the same exchange.
    const existingRequest = await exchangeRequestModel.findOne({
      requester: requesterId,
      recipient: recipientId,
      skillToLearn,
      skillOffered,
      status: "pending",
    });

    if (existingRequest) {
      return res.status(409).json({
        status: false,
        message: "You have already sent this exchange request.",
      });
    }

    // Create exchange request.
    const exchangeRequest = await exchangeRequestModel.create({
      requester: requesterId,
      recipient: recipientId,
      skillToLearn,
      skillOffered,
      message: message?.trim() ?? "",
    });

    await createNotification({
      recipient: recipientId,
      sender: requesterId,
      type: "exchange_request",
      title: "New Exchange Request",
      message: `${requester.name} sent you an exchange request.`,
      link: "/dashboard/requests",
      relatedRequest: exchangeRequest._id,
    });

    const populatedRequest = await exchangeRequestModel
      .findById(exchangeRequest._id)
      .populate("requester", "name username avatar")
      .populate("recipient", "name username avatar")
      .populate("skillToLearn", "name slug icon")
      .populate("skillOffered", "name slug icon");

    return res.status(201).json({
      status: true,
      message: "Exchange request sent successfully.",
      request: populatedRequest,
    });
  } catch (error) {
    console.error("Create exchange request error:", error);

    if (
      error instanceof mongoose.Error.ValidationError ||
      error instanceof mongoose.Error.CastError
    ) {
      return res.status(400).json({
        status: false,
        message: "Invalid exchange request data.",
      });
    }

    return res.status(500).json({
      status: false,
      message: "Unable to send exchange request.",
    });
  }
};

// --------------------------------------------------
// GET INCOMING / OUTGOING EXCHANGE REQUESTS
// GET /requests?type=incoming
// GET /requests?type=outgoing
// --------------------------------------------------

export const getExchangeRequests = async (
  req: AuthenticatedRequest,
  res: Response,
) => {
  try {
    const userId = req.user?._id;

    if (!userId) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized. Please sign in again.",
      });
    }

    // Validate request type.
    const type =
      typeof req.query.type === "string" ? req.query.type : "incoming";

    if (!["incoming", "outgoing"].includes(type)) {
      return res.status(400).json({
        status: false,
        message: "Invalid request type. Use incoming or outgoing.",
      });
    }

    // Validate optional status filter.
    const statusValue =
      typeof req.query.status === "string" ? req.query.status : undefined;

    const allowedStatuses: IExchangeRequest["status"][] = [
      "pending",
      "accepted",
      "rejected",
      "cancelled",
    ];

    if (
      statusValue &&
      !allowedStatuses.includes(statusValue as IExchangeRequest["status"])
    ) {
      return res.status(400).json({
        status: false,
        message: "Invalid request status.",
      });
    }

    const status = statusValue as IExchangeRequest["status"] | undefined;

    // Pagination.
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

    // Build query based on incoming or outgoing requests.
    const filter =
      type === "incoming" ? { recipient: userId } : { requester: userId };

    const requestFilter = status ? { ...filter, status } : filter;

    const [requests, totalRequests] = await Promise.all([
      exchangeRequestModel
        .find(requestFilter)
        .populate("requester", "name username avatar")
        .populate("recipient", "name username avatar")
        .populate("skillToLearn", "name slug icon")
        .populate("skillOffered", "name slug icon")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),

      exchangeRequestModel.countDocuments(requestFilter),
    ]);

    return res.status(200).json({
      status: true,
      message: "Exchange requests fetched successfully.",
      requests,
      pagination: {
        currentPage: page,
        limit,
        totalRequests,
        totalPages: Math.ceil(totalRequests / limit),
        hasNextPage: page * limit < totalRequests,
        hasPreviousPage: page > 1,
      },
    });
  } catch (error) {
    console.error("Get exchange requests error:", error);

    return res.status(500).json({
      status: false,
      message: "Unable to fetch exchange requests.",
    });
  }
};

// --------------------------------------------------
// ACCEPT / REJECT EXCHANGE REQUEST
// PATCH /requests/:requestId/accept
// PATCH /requests/:requestId/reject
// --------------------------------------------------

const respondToExchangeRequest = async (
  req: AuthenticatedRequest,
  res: Response,
  action: "accepted" | "rejected",
) => {
  try {
    const userId = req.user?._id;
    const { requestId } = req.params;

    if (!userId) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized.",
      });
    }

    if (
      typeof requestId !== "string" ||
      !mongoose.Types.ObjectId.isValid(requestId)
    ) {
      return res.status(400).json({
        status: false,
        message: "Invalid request ID.",
      });
    }

    const existingRequest = await exchangeRequestModel.findById(requestId);

    if (!existingRequest) {
      return res.status(404).json({
        status: false,
        message: "Exchange request not found.",
      });
    }

    // Only the recipient can accept or reject.
    if (existingRequest.recipient.toString() !== userId.toString()) {
      return res.status(403).json({
        status: false,
        message: "You cannot respond to this request.",
      });
    }

    if (existingRequest.status !== "pending") {
      return res.status(409).json({
        status: false,
        message: "This request has already been processed.",
      });
    }

    // Atomic update prevents two simultaneous responses.
    const updatedRequest = await exchangeRequestModel
      .findOneAndUpdate(
        {
          _id: requestId,
          recipient: userId,
          status: "pending",
        },
        {
          $set: {
            status: action,
            respondedAt: new Date(),
          },
        },
        { new: true },
      )
      .populate("requester", "name username avatar")
      .populate("recipient", "name username avatar")
      .populate("skillToLearn", "name slug icon")
      .populate("skillOffered", "name slug icon");

    if (!updatedRequest) {
      return res.status(409).json({
        status: false,
        message: "This request was already processed.",
      });
    }

    await createNotification({
      recipient: existingRequest.requester,
      sender: userId,
      type: action === "accepted" ? "request_accepted" : "request_rejected",
      title:
        action === "accepted"
          ? "Exchange Request Accepted"
          : "Exchange Request Rejected",
      message:
        action === "accepted"
          ? "Your exchange request has been accepted."
          : "Your exchange request has been rejected.",
      link: "/dashboard/requests",
      relatedRequest: existingRequest._id,
    });

    return res.status(200).json({
      status: true,
      message:
        action === "accepted"
          ? "Exchange request accepted."
          : "Exchange request rejected.",
      request: updatedRequest,
    });
  } catch (error) {
    console.error("Respond to exchange request error:", error);

    return res.status(500).json({
      status: false,
      message: "Unable to process exchange request.",
    });
  }
};

export const acceptExchangeRequest = async (
  req: AuthenticatedRequest,
  res: Response,
) => {
  return respondToExchangeRequest(req, res, "accepted");
};

export const rejectExchangeRequest = async (
  req: AuthenticatedRequest,
  res: Response,
) => {
  return respondToExchangeRequest(req, res, "rejected");
};

// --------------------------------------------------
// CANCEL EXCHANGE REQUEST
// PATCH /requests/:requestId/cancel
// --------------------------------------------------

export const cancelExchangeRequest = async (
  req: AuthenticatedRequest,
  res: Response,
) => {
  try {
    const userId = req.user?._id;
    const { requestId } = req.params;

    if (!userId) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized.",
      });
    }

    if (
      typeof requestId !== "string" ||
      !mongoose.Types.ObjectId.isValid(requestId)
    ) {
      return res.status(400).json({
        status: false,
        message: "Invalid request ID.",
      });
    }

    const existingRequest = await exchangeRequestModel.findById(requestId);

    if (!existingRequest) {
      return res.status(404).json({
        status: false,
        message: "Exchange request not found.",
      });
    }

    // Only the requester can cancel.
    if (existingRequest.requester.toString() !== userId.toString()) {
      return res.status(403).json({
        status: false,
        message: "You cannot cancel this request.",
      });
    }

    if (existingRequest.status !== "pending") {
      return res.status(409).json({
        status: false,
        message: "Only pending requests can be cancelled.",
      });
    }

    const cancelledRequest = await exchangeRequestModel
      .findOneAndUpdate(
        {
          _id: requestId,
          requester: userId,
          status: "pending",
        },
        {
          $set: {
            status: "cancelled",
            cancelledAt: new Date(),
          },
        },
        { new: true },
      )
      .populate("requester", "name username avatar")
      .populate("recipient", "name username avatar")
      .populate("skillToLearn", "name slug icon")
      .populate("skillOffered", "name slug icon");

    if (!cancelledRequest) {
      return res.status(409).json({
        status: false,
        message: "This request can no longer be cancelled.",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Exchange request cancelled successfully.",
      request: cancelledRequest,
    });
  } catch (error) {
    console.error("Cancel exchange request error:", error);

    return res.status(500).json({
      status: false,
      message: "Unable to cancel exchange request.",
    });
  }
};

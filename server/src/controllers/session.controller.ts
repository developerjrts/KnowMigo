import type { Request, Response } from "express";
import mongoose from "mongoose";

import sessionModel from "../models/session.model.js";
import exchangeRequestModel from "../models/exchangeRequest.model.js";
import createNotification from "../utils/create.notification.js";

type AuthenticatedRequest = Request & {
  user?: {
    _id: mongoose.Types.ObjectId;
  };
};

const populateSession = (query: any) =>
  query
    .populate({
      path: "exchangeRequest",
      populate: [
        { path: "requester", select: "name username avatar" },
        { path: "recipient", select: "name username avatar" },
        { path: "skillToLearn", select: "name slug icon" },
        { path: "skillOffered", select: "name slug icon" },
      ],
    })
    .populate("participants", "name username avatar")
    .populate("createdBy", "name username avatar");

// CREATE SESSION
// POST /sessions

export const createSession = async (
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

    const {
      exchangeRequestId,
      scheduledAt,
      duration = 60,
      meetingLink = "",
      notes = "",
    } = req.body;

    if (
      typeof exchangeRequestId !== "string" ||
      !mongoose.Types.ObjectId.isValid(exchangeRequestId)
    ) {
      return res.status(400).json({
        status: false,
        message: "Invalid exchange request ID.",
      });
    }

    const date = new Date(scheduledAt);

    if (
      typeof scheduledAt !== "string" ||
      Number.isNaN(date.getTime()) ||
      date.getTime() <= Date.now()
    ) {
      return res.status(400).json({
        status: false,
        message: "Choose a valid future session date.",
      });
    }

    if (!Number.isInteger(duration) || duration < 15 || duration > 240) {
      return res.status(400).json({
        status: false,
        message: "Duration must be between 15 and 240 minutes.",
      });
    }

    if (
      typeof meetingLink !== "string" ||
      meetingLink.length > 500 ||
      (meetingLink.trim() && !/^https?:\/\/\S+$/i.test(meetingLink.trim()))
    ) {
      return res.status(400).json({
        status: false,
        message: "Please provide a valid HTTP or HTTPS meeting link.",
      });
    }

    if (typeof notes !== "string" || notes.trim().length > 1000) {
      return res.status(400).json({
        status: false,
        message: "Notes cannot exceed 1000 characters.",
      });
    }

    const exchangeRequest =
      await exchangeRequestModel.findById(exchangeRequestId);

    if (!exchangeRequest) {
      return res.status(404).json({
        status: false,
        message: "Exchange request not found.",
      });
    }

    const isParticipant =
      exchangeRequest.requester.toString() === userId.toString() ||
      exchangeRequest.recipient.toString() === userId.toString();

    if (!isParticipant) {
      return res.status(403).json({
        status: false,
        message: "You are not part of this exchange.",
      });
    }

    if (exchangeRequest.status !== "accepted") {
      return res.status(400).json({
        status: false,
        message: "Only accepted requests can be scheduled.",
      });
    }

    const session = await sessionModel.create({
      exchangeRequest: exchangeRequest._id,
      participants: [exchangeRequest.requester, exchangeRequest.recipient],
      createdBy: userId,
      scheduledAt: date,
      duration,
      meetingLink: meetingLink.trim(),
      notes: notes.trim(),
    });

    const otherParticipant =
      exchangeRequest.requester.toString() === userId.toString()
        ? exchangeRequest.recipient
        : exchangeRequest.requester;

    await createNotification({
      recipient: otherParticipant,
      sender: userId,
      type: "session_scheduled",
      title: "New Learning Session",
      message: "A learning session has been scheduled.",
      link: "/dashboard/sessions",
    });

    const populated = await populateSession(sessionModel.findById(session._id));

    return res.status(201).json({
      status: true,
      message: "Learning session scheduled successfully.",
      session: populated,
    });
  } catch (error) {
    console.error("Create session error:", error);

    if (
      error instanceof mongoose.Error.ValidationError ||
      error instanceof mongoose.Error.CastError
    ) {
      return res.status(400).json({
        status: false,
        message: "Invalid session information.",
      });
    }

    if (
      error instanceof mongoose.mongo.MongoServerError &&
      error.code === 11000
    ) {
      return res.status(409).json({
        status: false,
        message: "A session already exists for this exchange.",
      });
    }

    return res.status(500).json({
      status: false,
      message: "Unable to schedule session.",
    });
  }
};

// GET MY SESSIONS
// GET /sessions

export const getSessions = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user?._id;

    if (!userId) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized.",
      });
    }

    const status =
      typeof req.query.status === "string" ? req.query.status : undefined;

    if (status && !["scheduled", "completed", "cancelled"].includes(status)) {
      return res.status(400).json({
        status: false,
        message: "Invalid session status.",
      });
    }

    const requestedPage = Number.parseInt(
      typeof req.query.page === "string" ? req.query.page : "1",
      10,
    );

    const page =
      Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;

    const limit = 10;

    const filter: Record<string, unknown> = {
      participants: userId,
      ...(status ? { status } : {}),
    };

    const [sessions, total] = await Promise.all([
      populateSession(sessionModel.find(filter))
        .sort({ scheduledAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      sessionModel.countDocuments(filter),
    ]);

    return res.status(200).json({
      status: true,
      message: "Sessions fetched successfully.",
      sessions,
      pagination: {
        currentPage: page,
        limit,
        totalSessions: total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Get sessions error:", error);

    return res.status(500).json({
      status: false,
      message: "Unable to fetch sessions.",
    });
  }
};

// UPDATE SESSION
// PATCH /sessions/:sessionId

export const updateSession = async (
  req: AuthenticatedRequest,
  res: Response,
) => {
  try {
    const userId = req.user?._id;
    const { sessionId } = req.params;

    if (!userId) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized.",
      });
    }

    if (
      typeof sessionId !== "string" ||
      !mongoose.Types.ObjectId.isValid(sessionId)
    ) {
      return res.status(400).json({
        status: false,
        message: "Invalid session ID.",
      });
    }

    const session = await sessionModel.findOne({
      _id: sessionId,
      participants: userId,
    });

    if (!session) {
      return res.status(404).json({
        status: false,
        message: "Session not found.",
      });
    }

    if (session.status !== "scheduled") {
      return res.status(409).json({
        status: false,
        message: "This session is no longer editable.",
      });
    }

    const { status, scheduledAt, duration, meetingLink, notes } = req.body;

    if (status !== undefined) {
      if (!["completed", "cancelled"].includes(status)) {
        return res.status(400).json({
          status: false,
          message: "Invalid session status.",
        });
      }

      session.status = status;

      if (status === "completed") {
        session.completedAt = new Date();
      }

      if (status === "cancelled") {
        session.cancelledAt = new Date();
      }
    } else {
      if (scheduledAt !== undefined) {
        const date = new Date(scheduledAt);

        if (
          typeof scheduledAt !== "string" ||
          Number.isNaN(date.getTime()) ||
          date.getTime() <= Date.now()
        ) {
          return res.status(400).json({
            status: false,
            message: "Choose a valid future date.",
          });
        }

        session.scheduledAt = date;
      }

      if (duration !== undefined) {
        if (!Number.isInteger(duration) || duration < 15 || duration > 240) {
          return res.status(400).json({
            status: false,
            message: "Duration must be between 15 and 240 minutes.",
          });
        }

        session.duration = duration;
      }

      if (meetingLink !== undefined) {
        if (
          typeof meetingLink !== "string" ||
          meetingLink.length > 500 ||
          (meetingLink.trim() && !/^https?:\/\/\S+$/i.test(meetingLink.trim()))
        ) {
          return res.status(400).json({
            status: false,
            message: "Invalid meeting link.",
          });
        }

        session.meetingLink = meetingLink.trim();
      }

      if (notes !== undefined) {
        if (typeof notes !== "string" || notes.trim().length > 1000) {
          return res.status(400).json({
            status: false,
            message: "Notes cannot exceed 1000 characters.",
          });
        }

        session.notes = notes.trim();
      }
    }

    await session.save();

    const otherParticipant = session.participants.find(
      (id) => id.toString() !== userId.toString(),
    );

    if (otherParticipant && status) {
      await createNotification({
        recipient: otherParticipant,
        sender: userId,
        type: status === "completed" ? "session_completed" : "system",
        title:
          status === "completed"
            ? "Learning Session Completed"
            : "Learning Session Cancelled",
        message:
          status === "completed"
            ? "Your learning partner marked the session as completed."
            : "Your learning partner cancelled the session.",
        link: "/dashboard/sessions",
      });
    }

    const populated = await populateSession(sessionModel.findById(session._id));

    return res.status(200).json({
      status: true,
      message: "Session updated successfully.",
      session: populated,
    });
  } catch (error) {
    console.error("Update session error:", error);

    return res.status(500).json({
      status: false,
      message: "Unable to update session.",
    });
  }
};

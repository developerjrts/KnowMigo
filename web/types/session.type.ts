import type {
  ExchangeRequest,
  ExchangeRequestUser,
} from "./exchangeRequest.type";

export type SessionStatus = "scheduled" | "completed" | "cancelled";

export interface LearningSession {
  _id: string;
  exchangeRequest: ExchangeRequest;
  participants: ExchangeRequestUser[];
  createdBy: ExchangeRequestUser;
  scheduledAt: string;
  duration: number;
  meetingLink: string;
  notes: string;
  status: SessionStatus;
  completedAt: string | null;
  cancelledAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSessionPayload {
  exchangeRequestId: string;
  scheduledAt: string;
  duration: number;
  meetingLink?: string;
  notes?: string;
}

export interface UpdateSessionPayload {
  status?: "completed" | "cancelled";
  scheduledAt?: string;
  duration?: number;
  meetingLink?: string;
  notes?: string;
}

import api from "@/api/api";

import type {
  LearningSession,
  CreateSessionPayload,
  UpdateSessionPayload,
  SessionStatus,
} from "@/types/session.type";

interface SessionResponse {
  status: boolean;
  message: string;
  session: LearningSession;
}

interface SessionsResponse {
  status: boolean;
  message: string;
  sessions: LearningSession[];
  pagination: {
    currentPage: number;
    limit: number;
    totalSessions: number;
    totalPages: number;
  };
}

export const getSessions = async (
  status?: SessionStatus,
): Promise<LearningSession[]> => {
  const { data } = await api.get<SessionsResponse>("/sessions", {
    params: status ? { status } : {},
  });

  if (!data.status) {
    throw new Error(data.message);
  }

  return data.sessions ?? [];
};

export const createSession = async (
  payload: CreateSessionPayload,
): Promise<LearningSession> => {
  const { data } = await api.post<SessionResponse>("/sessions", payload);

  if (!data.status || !data.session) {
    throw new Error(data.message || "Unable to schedule session.");
  }

  return data.session;
};

export const updateSession = async (
  sessionId: string,
  payload: UpdateSessionPayload,
): Promise<LearningSession> => {
  const { data } = await api.patch<SessionResponse>(
    `/sessions/${sessionId}`,
    payload,
  );

  if (!data.status || !data.session) {
    throw new Error(data.message || "Unable to update session.");
  }

  return data.session;
};

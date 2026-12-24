export interface ExchangeRequestUser {
  _id: string;
  name: string;
  username: string;
  avatar: string | null;
}

export interface ExchangeRequestSkill {
  _id: string;
  name: string;
  slug: string;
  icon: string | null;
}

export type ExchangeRequestStatus =
  | "pending"
  | "accepted"
  | "rejected"
  | "cancelled";

export type ExchangeRequestType = "incoming" | "outgoing";

export interface CreateExchangeRequestPayload {
  recipientId: string;
  skillToLearn: string;
  skillOffered: string;
  message?: string;
}

export interface ExchangeRequest {
  _id: string;
  requester: ExchangeRequestUser;
  recipient: ExchangeRequestUser;
  skillToLearn: ExchangeRequestSkill;
  skillOffered: ExchangeRequestSkill;
  message: string;
  status: ExchangeRequestStatus;
  respondedAt: string | null;
  cancelledAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ExchangeRequestPagination {
  currentPage: number;
  limit: number;
  totalRequests: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface GetExchangeRequestsParams {
  type?: ExchangeRequestType;
  status?: ExchangeRequestStatus;
  page?: number;
  limit?: number;
}

export interface GetExchangeRequestsResult {
  requests: ExchangeRequest[];
  pagination: ExchangeRequestPagination;
}

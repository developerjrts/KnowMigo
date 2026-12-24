import api from "@/api/api";

import type {
  ExchangeRequest,
  ExchangeRequestStatus,
  ExchangeRequestType,
  GetExchangeRequestsParams,
  GetExchangeRequestsResult,
} from "@/types/exchangeRequest.type";

interface ExchangeRequestsResponse {
  status: boolean;
  message: string;
  requests: ExchangeRequest[];
  pagination: GetExchangeRequestsResult["pagination"];
}

interface ExchangeRequestActionResponse {
  status: boolean;
  message: string;
  request: ExchangeRequest;
}

// GET INCOMING / OUTGOING REQUESTS
export const getExchangeRequests = async (
  params: GetExchangeRequestsParams,
): Promise<GetExchangeRequestsResult> => {
  const { data } = await api.get<ExchangeRequestsResponse>("/requests", {
    params: {
      type: params.type,
      ...(params.status ? { status: params.status } : {}),
      page: params.page ?? 1,
      limit: params.limit ?? 10,
    },
  });

  if (!data.status) {
    throw new Error(data.message || "Unable to fetch exchange requests.");
  }

  return {
    requests: data.requests ?? [],
    pagination: data.pagination,
  };
};

// ACCEPT REQUEST
export const acceptExchangeRequest = async (
  requestId: string,
): Promise<ExchangeRequest> => {
  return updateExchangeRequest(
    `/requests/${requestId}/accept`,
    "Unable to accept this request.",
  );
};

// REJECT REQUEST
export const rejectExchangeRequest = async (
  requestId: string,
): Promise<ExchangeRequest> => {
  return updateExchangeRequest(
    `/requests/${requestId}/reject`,
    "Unable to reject this request.",
  );
};

// CANCEL REQUEST
export const cancelExchangeRequest = async (
  requestId: string,
): Promise<ExchangeRequest> => {
  return updateExchangeRequest(
    `/requests/${requestId}/cancel`,
    "Unable to cancel this request.",
  );
};

// SHARED ACTION HANDLER
const updateExchangeRequest = async (
  endpoint: string,
  fallbackMessage: string,
): Promise<ExchangeRequest> => {
  const { data } = await api.patch<ExchangeRequestActionResponse>(endpoint);

  if (!data.status || !data.request) {
    throw new Error(data.message || fallbackMessage);
  }

  return data.request;
};

import api from "@/api/api";

import type {
  CreateExchangeRequestPayload,
  ExchangeRequest,
} from "@/types/exchangeRequest.type";

interface CreateExchangeRequestResponse {
  status: boolean;
  message: string;
  request: ExchangeRequest;
}

const createExchangeRequest = async (
  payload: CreateExchangeRequestPayload,
): Promise<ExchangeRequest> => {
  const { data } = await api.post<CreateExchangeRequestResponse>(
    "/requests",
    payload,
  );

  if (!data.status || !data.request) {
    throw new Error(data.message || "Unable to send exchange request.");
  }

  return data.request;
};

export default createExchangeRequest;

import api from "@/api/api";
import type { ExchangeRequest } from "@/types/exchangeRequest.type";

interface ExchangeRequestResponse {
  status: boolean;
  message: string;
  request: ExchangeRequest;
}

const cancelExchangeRequest = async (
  requestId: string,
): Promise<ExchangeRequest> => {
  const { data } = await api.patch<ExchangeRequestResponse>(
    `/requests/${requestId}/cancel`,
  );

  if (!data.status || !data.request) {
    throw new Error(data.message || "Unable to cancel exchange request.");
  }

  return data.request;
};

export default cancelExchangeRequest;

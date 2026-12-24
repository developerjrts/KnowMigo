import api from "@/api/api";
import type { ExchangeRequest } from "@/types/exchangeRequest.type";

interface ExchangeRequestResponse {
  status: boolean;
  message: string;
  request: ExchangeRequest;
}

const acceptExchangeRequest = async (
  requestId: string,
): Promise<ExchangeRequest> => {
  const { data } = await api.patch<ExchangeRequestResponse>(
    `/requests/${requestId}/accept`,
  );

  if (!data.status || !data.request) {
    throw new Error(data.message || "Unable to accept exchange request.");
  }

  return data.request;
};

export default acceptExchangeRequest;

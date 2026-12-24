import api from "@/api/api";
import type { ExchangeRequest } from "@/types/exchangeRequest.type";

interface ExchangeRequestResponse {
  status: boolean;
  message: string;
  request: ExchangeRequest;
}

const rejectExchangeRequest = async (
  requestId: string,
): Promise<ExchangeRequest> => {
  const { data } = await api.patch<ExchangeRequestResponse>(
    `/requests/${requestId}/reject`,
  );

  if (!data.status || !data.request) {
    throw new Error(data.message || "Unable to reject exchange request.");
  }

  return data.request;
};

export default rejectExchangeRequest;

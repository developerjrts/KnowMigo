import api from "@/api/api";
import type {
  ExchangeRequest,
  ExchangeRequestPagination,
  GetExchangeRequestsParams,
} from "@/types/exchangeRequest.type";

interface GetExchangeRequestsResponse {
  status: boolean;
  message: string;
  requests: ExchangeRequest[];
  pagination: ExchangeRequestPagination;
}

const getExchangeRequests = async (
  params: GetExchangeRequestsParams = {},
): Promise<{
  requests: ExchangeRequest[];
  pagination: ExchangeRequestPagination;
}> => {
  const { data } = await api.get<GetExchangeRequestsResponse>("/requests", {
    params: {
      type: params.type ?? "incoming",
      status: params.status || undefined,
      page: params.page ?? 1,
      limit: params.limit ?? 10,
    },
  });

  if (!data.status) {
    throw new Error(data.message || "Unable to fetch exchange requests.");
  }

  return {
    requests: data.requests,
    pagination: data.pagination,
  };
};

export default getExchangeRequests;

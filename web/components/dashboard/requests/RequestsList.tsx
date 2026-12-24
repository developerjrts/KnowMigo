"use client";

import { Stack } from "@mui/material";

import type {
  ExchangeRequest,
  ExchangeRequestType,
} from "@/types/exchangeRequest.type";

import ExchangeRequestCard, {
  type ExchangeRequestAction,
} from "./ExchangeRequestCard";

interface RequestsListProps {
  requests: ExchangeRequest[];
  type: ExchangeRequestType;
  actionLoadingId: string | null;
  onAction: (requestId: string, action: ExchangeRequestAction) => void;
}

const RequestsList = ({
  requests,
  type,
  actionLoadingId,
  onAction,
}: RequestsListProps) => {
  return (
    <Stack spacing={2}>
      {requests.map((request) => (
        <ExchangeRequestCard
          key={request._id}
          request={request}
          type={type}
          actionLoading={actionLoadingId === request._id}
          onAction={onAction}
        />
      ))}
    </Stack>
  );
};

export default RequestsList;

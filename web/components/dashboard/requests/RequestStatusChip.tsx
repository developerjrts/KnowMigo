"use client";

import { Chip } from "@mui/material";

import type { ExchangeRequestStatus } from "@/types/exchangeRequest.type";

interface RequestStatusChipProps {
  status: ExchangeRequestStatus;
}

const statusConfig: Record<
  ExchangeRequestStatus,
  {
    label: string;
    color: "warning" | "success" | "error" | "default";
  }
> = {
  pending: {
    label: "Pending",
    color: "warning",
  },
  accepted: {
    label: "Accepted",
    color: "success",
  },
  rejected: {
    label: "Rejected",
    color: "error",
  },
  cancelled: {
    label: "Cancelled",
    color: "default",
  },
};

const RequestStatusChip = ({ status }: RequestStatusChipProps) => {
  const config = statusConfig[status];

  return (
    <Chip
      size="small"
      label={config.label}
      color={config.color}
      variant="outlined"
      sx={{
        fontWeight: 600,
        borderRadius: 2,
      }}
    />
  );
};

export default RequestStatusChip;

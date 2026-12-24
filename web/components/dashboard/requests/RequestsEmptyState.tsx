"use client";

import { Box, Card, Typography } from "@mui/material";

import HourglassTopRoundedIcon from "@mui/icons-material/HourglassTopRounded";

import type { ExchangeRequestType } from "@/types/exchangeRequest.type";

interface RequestsEmptyStateProps {
  type: ExchangeRequestType;
  statusFilter: string;
}

const RequestsEmptyState = ({
  type,
  statusFilter,
}: RequestsEmptyStateProps) => {
  const statusText = statusFilter === "all" ? "" : `${statusFilter} `;

  return (
    <Card
      elevation={0}
      sx={{
        border: "1px dashed",
        borderColor: "divider",
        borderRadius: 3,
        py: 7,
        px: 2,
        textAlign: "center",
        bgcolor: "background.paper",
      }}
    >
      <Box
        sx={{
          width: 60,
          height: 60,
          borderRadius: "50%",
          bgcolor: "action.hover",
          display: "grid",
          placeItems: "center",
          mx: "auto",
          mb: 2,
          color: "text.secondary",
        }}
      >
        <HourglassTopRoundedIcon fontSize="large" />
      </Box>

      <Typography
        variant="h6"
        sx={{
          fontWeight: 700,
        }}
      >
        No {statusText}requests found
      </Typography>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{
          mt: 1,
          maxWidth: 400,
          mx: "auto",
        }}
      >
        {type === "incoming"
          ? "When another student sends you an exchange request, it will appear here."
          : "Requests you send to other students will appear here."}
      </Typography>
    </Card>
  );
};

export default RequestsEmptyState;

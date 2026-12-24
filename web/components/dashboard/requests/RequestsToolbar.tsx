"use client";

import {
  Box,
  Button,
  MenuItem,
  Select,
  Stack,
  Typography,
} from "@mui/material";

import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";

import type { ExchangeRequestStatus } from "@/types/exchangeRequest.type";

interface RequestsToolbarProps {
  totalRequests: number;
  statusFilter: string;
  loading: boolean;
  onStatusChange: (value: string) => void;
  onRefresh: () => void;
}

const statusOptions = [
  { label: "All requests", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Accepted", value: "accepted" },
  { label: "Rejected", value: "rejected" },
  { label: "Cancelled", value: "cancelled" },
] satisfies { label: string; value: "all" | ExchangeRequestStatus }[];

const RequestsToolbar = ({
  totalRequests,
  statusFilter,
  loading,
  onStatusChange,
  onRefresh,
}: RequestsToolbarProps) => {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      sx={{
        alignItems: { xs: "stretch", sm: "center" },
        justifyContent: "space-between",
      }}
      spacing={2}
    >
      <Box>
        <Typography variant="body2" color="text.secondary">
          {totalRequests} {totalRequests === 1 ? "request" : "requests"} found
        </Typography>
      </Box>

      <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
        <Select
          size="small"
          value={statusFilter}
          onChange={(event) => onStatusChange(event.target.value)}
          sx={{
            minWidth: 160,
            bgcolor: "background.paper",
            borderRadius: 2,
          }}
        >
          {statusOptions.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>

        <Button
          variant="outlined"
          color="inherit"
          aria-label="Refresh requests"
          onClick={onRefresh}
          disabled={loading}
          sx={{
            minWidth: 42,
            width: 42,
            height: 40,
            borderRadius: 2,
            px: 0,
          }}
        >
          <RefreshRoundedIcon fontSize="small" />
        </Button>
      </Stack>
    </Stack>
  );
};

export default RequestsToolbar;

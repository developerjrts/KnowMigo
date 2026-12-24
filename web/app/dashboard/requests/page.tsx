"use client";

import { useCallback, useEffect, useState } from "react";

import { Alert, Box, CircularProgress, Stack, Typography } from "@mui/material";

import {
  acceptExchangeRequest,
  cancelExchangeRequest,
  getExchangeRequests,
  rejectExchangeRequest,
} from "@/services/exchangeRequest/exchangeRequest.service";

import type {
  ExchangeRequest,
  ExchangeRequestStatus,
  ExchangeRequestType,
} from "@/types/exchangeRequest.type";

import RequestsHeader from "@/components/dashboard/requests/RequestsHeader";
import RequestsTabs from "@/components/dashboard/requests/RequestsTabs";
import RequestsToolbar from "@/components/dashboard/requests/RequestsToolbar";
import RequestsList from "@/components/dashboard/requests/RequestsList";
import RequestsEmptyState from "@/components/dashboard/requests/RequestsEmptyState";
import RequestsPagination from "@/components/dashboard/requests/RequestsPagination";

import type { ExchangeRequestAction } from "@/components/dashboard/requests/ExchangeRequestCard";

const PAGE_LIMIT = 10;

const RequestsPage = () => {
  // Tabs
  const [type, setType] = useState<ExchangeRequestType>("incoming");

  // Filters
  const [statusFilter, setStatusFilter] = useState("all");

  // Requests
  const [requests, setRequests] = useState<ExchangeRequest[]>([]);
  const [totalRequests, setTotalRequests] = useState(0);

  // Pagination
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Loading and errors
  const [loading, setLoading] = useState(true);
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  // --------------------------------------------------
  // FETCH REQUESTS
  // --------------------------------------------------

  const fetchRequests = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await getExchangeRequests({
        type,
        status:
          statusFilter === "all"
            ? undefined
            : (statusFilter as ExchangeRequestStatus),
        page,
        limit: PAGE_LIMIT,
      });

      setRequests(result.requests);
      setTotalRequests(result.pagination.totalRequests);
      setTotalPages(Math.max(result.pagination.totalPages, 1));
    } catch (err) {
      setRequests([]);
      setTotalRequests(0);
      setTotalPages(1);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load exchange requests.",
      );
    } finally {
      setLoading(false);
    }
  }, [type, statusFilter, page]);

  useEffect(() => {
    void fetchRequests();
  }, [fetchRequests]);

  // --------------------------------------------------
  // TAB CHANGE
  // --------------------------------------------------

  const handleTabChange = (newType: ExchangeRequestType) => {
    setType(newType);
    setPage(1);
  };

  // --------------------------------------------------
  // STATUS FILTER CHANGE
  // --------------------------------------------------

  const handleStatusChange = (value: string) => {
    setStatusFilter(value);
    setPage(1);
  };

  // --------------------------------------------------
  // REQUEST ACTIONS
  // --------------------------------------------------

  const handleAction = async (
    requestId: string,
    action: ExchangeRequestAction,
  ) => {
    setActionLoadingId(requestId);
    setError("");

    try {
      if (action === "accept") {
        await acceptExchangeRequest(requestId);
      } else if (action === "reject") {
        await rejectExchangeRequest(requestId);
      } else {
        await cancelExchangeRequest(requestId);
      }

      await fetchRequests();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update this exchange request.",
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 1200,
        mx: "auto",
        display: "flex",
        flexDirection: "column",
        gap: 3,
      }}
    >
      <RequestsHeader />

      <RequestsTabs value={type} onChange={handleTabChange} />

      <RequestsToolbar
        totalRequests={totalRequests}
        statusFilter={statusFilter}
        loading={loading}
        onStatusChange={handleStatusChange}
        onRefresh={() => void fetchRequests()}
      />

      {error && (
        <Alert
          severity="error"
          onClose={() => setError("")}
          sx={{ borderRadius: 2 }}
        >
          {error}
        </Alert>
      )}

      {loading ? (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
            py: 10,
          }}
        >
          <CircularProgress size={32} />

          <Typography variant="body2" color="text.secondary">
            Loading exchange requests...
          </Typography>
        </Box>
      ) : requests.length > 0 ? (
        <>
          <RequestsList
            requests={requests}
            type={type}
            actionLoadingId={actionLoadingId}
            onAction={handleAction}
          />

          <RequestsPagination
            page={page}
            totalPages={totalPages}
            onChange={setPage}
          />
        </>
      ) : (
        <RequestsEmptyState type={type} statusFilter={statusFilter} />
      )}
    </Box>
  );
};

export default RequestsPage;

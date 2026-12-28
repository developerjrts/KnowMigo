"use client";

import { useCallback, useEffect, useState } from "react";

import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Stack,
  Typography,
} from "@mui/material";

import AddRoundedIcon from "@mui/icons-material/AddRounded";
import EventBusyRoundedIcon from "@mui/icons-material/EventBusyRounded";

import SessionsHeader from "@/components/dashboard/sessions/SessionsHeader";
import SessionsList from "@/components/dashboard/sessions/SessionsList";
import ScheduleSessionDialog from "@/components/dashboard/sessions/ScheduleSessionDialog";

import {
  createSession,
  getSessions,
  updateSession,
} from "@/services/session/session.service";

import { getExchangeRequests } from "@/services/exchangeRequest/exchangeRequest.service";

import { useUser } from "@/context/user.context";

import type { ExchangeRequest } from "@/types/exchangeRequest.type";
import type {
  CreateSessionPayload,
  LearningSession,
} from "@/types/session.type";

const SessionsPage = () => {
  const { user } = useUser();

  const [sessions, setSessions] = useState<LearningSession[]>([]);
  const [acceptedRequests, setAcceptedRequests] = useState<ExchangeRequest[]>(
    [],
  );

  const [loading, setLoading] = useState(true);
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);
  const [scheduleLoading, setScheduleLoading] = useState(false);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [sessionData, incoming, outgoing] = await Promise.all([
        getSessions(),
        getExchangeRequests({
          type: "incoming",
          status: "accepted",
        }),
        getExchangeRequests({
          type: "outgoing",
          status: "accepted",
        }),
      ]);

      setSessions(sessionData);

      const allRequests = [...incoming.requests, ...outgoing.requests];

      setAcceptedRequests(
        allRequests.filter(
          (request, index, self) =>
            self.findIndex((item) => item._id === request._id) === index,
        ),
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load sessions.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchData();
  }, [fetchData]);

  const handleSchedule = async (payload: CreateSessionPayload) => {
    setScheduleLoading(true);

    try {
      await createSession(payload);
      setDialogOpen(false);
      setSuccess("Learning session scheduled successfully.");
      await fetchData();
    } catch (err) {
      throw err;
    } finally {
      setScheduleLoading(false);
    }
  };

  const handleAction = async (
    id: string,
    status: "completed" | "cancelled",
  ) => {
    setActionLoadingId(id);
    setError("");
    setSuccess("");

    try {
      await updateSession(id, { status });
      setSuccess(
        status === "completed"
          ? "Session marked as completed."
          : "Session cancelled successfully.",
      );
      await fetchData();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to update session.",
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  const scheduledCount = sessions.filter(
    (session) => session.status === "scheduled",
  ).length;

  const completedCount = sessions.filter(
    (session) => session.status === "completed",
  ).length;

  const usedRequestIds = new Set(
    sessions.map((session) => session.exchangeRequest._id),
  );

  const availableRequests = acceptedRequests.filter(
    (request) => !usedRequestIds.has(request._id),
  );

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
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          flexDirection: { xs: "column", sm: "row" },
          gap: 2,
        }}
      >
        <SessionsHeader />

        <Button
          variant="contained"
          startIcon={<AddRoundedIcon />}
          onClick={() => setDialogOpen(true)}
          disabled={availableRequests.length === 0}
          sx={{ borderRadius: 2, textTransform: "none" }}
        >
          Schedule Session
        </Button>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
          },
          gap: 2,
        }}
      >
        <StatCard title="Upcoming / Active" value={scheduledCount} />

        <StatCard title="Completed Sessions" value={completedCount} />
      </Box>

      {error && (
        <Alert severity="error" onClose={() => setError("")}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" onClose={() => setSuccess("")}>
          {success}
        </Alert>
      )}

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
          <CircularProgress />
        </Box>
      ) : sessions.length > 0 ? (
        <SessionsList
          sessions={[...sessions].sort(
            (a, b) =>
              new Date(b.scheduledAt).getTime() -
              new Date(a.scheduledAt).getTime(),
          )}
          currentUserId={user?._id || ""}
          loadingId={actionLoadingId}
          onAction={handleAction}
        />
      ) : (
        <Box
          sx={{
            py: 8,
            px: 3,
            textAlign: "center",
            border: "1px dashed",
            borderColor: "divider",
            borderRadius: 3,
          }}
        >
          <EventBusyRoundedIcon
            sx={{ fontSize: 48, color: "text.secondary", mb: 1 }}
          />

          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
            }}
          >
            No learning sessions yet
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 1, mb: 2 }}
          >
            Schedule your first session with an accepted exchange partner.
          </Typography>

          <Button
            variant="contained"
            disabled={availableRequests.length === 0}
            onClick={() => setDialogOpen(true)}
          >
            Schedule Your First Session
          </Button>
        </Box>
      )}

      {!loading && availableRequests.length === 0 && sessions.length === 0 && (
        <Typography
          variant="caption"
          sx={{ textAlign: "center" }}
          color="text.secondary"
        >
          You need an accepted exchange request before scheduling a session.
        </Typography>
      )}

      <ScheduleSessionDialog
        open={dialogOpen}
        requests={availableRequests}
        loading={scheduleLoading}
        onClose={() => setDialogOpen(false)}
        onSubmit={handleSchedule}
      />
    </Box>
  );
};

const StatCard = ({ title, value }: { title: string; value: number }) => (
  <Box
    sx={{
      p: 2.5,
      border: "1px solid",
      borderColor: "divider",
      borderRadius: 3,
      bgcolor: "background.paper",
    }}
  >
    <Typography variant="body2" color="text.secondary">
      {title}
    </Typography>

    <Typography
      variant="h4"
      sx={{
        mt: 1,
        fontWeight: 800,
      }}
    >
      {value}
    </Typography>
  </Box>
);

export default SessionsPage;

"use client";

import { useCallback, useEffect, useState } from "react";

import { Alert, Box, CircularProgress, Typography } from "@mui/material";

import HistoryHeader from "@/components/dashboard/history/HistoryHeader";
import HistoryStats from "@/components/dashboard/history/HistoryStats";
import HistoryList from "@/components/dashboard/history/HistoryList";
import HistoryEmptyState from "@/components/dashboard/history/HistoryEmptyState";

import { getSessions } from "@/services/session/session.service";
import { useUser } from "@/context/user.context";

import type { LearningSession } from "@/types/session.type";

const HistoryPage = () => {
  const { user } = useUser();

  const [sessions, setSessions] = useState<LearningSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchHistory = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [completed, cancelled] = await Promise.all([
        getSessions("completed"),
        getSessions("cancelled"),
      ]);

      setSessions(
        [...completed, ...cancelled].sort(
          (a, b) =>
            new Date(b.scheduledAt).getTime() -
            new Date(a.scheduledAt).getTime(),
        ),
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load learning history.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchHistory();
  }, [fetchHistory]);

  const completedCount = sessions.filter(
    (session) => session.status === "completed",
  ).length;

  const cancelledCount = sessions.filter(
    (session) => session.status === "cancelled",
  ).length;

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
      <HistoryHeader loading={loading} onRefresh={() => void fetchHistory()} />

      <HistoryStats
        total={sessions.length}
        completed={completedCount}
        cancelled={cancelledCount}
      />

      {error && (
        <Alert severity="error" onClose={() => setError("")}>
          {error}
        </Alert>
      )}

      {loading ? (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            py: 10,
            gap: 2,
          }}
        >
          <CircularProgress size={30} />

          <Typography variant="body2" color="text.secondary">
            Loading learning history...
          </Typography>
        </Box>
      ) : sessions.length > 0 ? (
        <HistoryList sessions={sessions} currentUserId={user?._id || ""} />
      ) : (
        <HistoryEmptyState />
      )}
    </Box>
  );
};

export default HistoryPage;

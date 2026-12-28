"use client";

import { Stack } from "@mui/material";

import type { LearningSession } from "@/types/session.type";
import SessionCard from "./SessionCard";

interface Props {
  sessions: LearningSession[];
  currentUserId: string;
  loadingId: string | null;
  onAction: (id: string, status: "completed" | "cancelled") => void;
}

const SessionsList = ({
  sessions,
  currentUserId,
  loadingId,
  onAction,
}: Props) => {
  return (
    <Stack spacing={2}>
      {sessions.map((session) => (
        <SessionCard
          key={session._id}
          session={session}
          currentUserId={currentUserId}
          loading={loadingId === session._id}
          onAction={onAction}
        />
      ))}
    </Stack>
  );
};

export default SessionsList;

import Stack from "@mui/material/Stack";

import type { LearningSession } from "@/types/session.type";

import HistoryCard from "./HistoryCard";

interface Props {
  sessions: LearningSession[];
  currentUserId: string;
}

const HistoryList = ({ sessions, currentUserId }: Props) => {
  return (
    <Stack spacing={2}>
      {sessions.map((session) => (
        <HistoryCard
          key={session._id}
          session={session}
          currentUserId={currentUserId}
        />
      ))}
    </Stack>
  );
};

export default HistoryList;

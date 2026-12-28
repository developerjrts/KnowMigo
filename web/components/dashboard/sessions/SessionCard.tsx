"use client";

import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

import CalendarTodayRoundedIcon from "@mui/icons-material/CalendarTodayRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import VideoCallRoundedIcon from "@mui/icons-material/VideoCallRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CancelRoundedIcon from "@mui/icons-material/CancelRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";

import type { LearningSession } from "@/types/session.type";

interface Props {
  session: LearningSession;
  currentUserId: string;
  loading: boolean;
  onAction: (id: string, status: "completed" | "cancelled") => void;
}

const SessionCard = ({ session, currentUserId, loading, onAction }: Props) => {
  const otherStudent = session.participants.find(
    (person) => person._id !== currentUserId,
  );

  const date = new Date(session.scheduledAt);

  const isValidDate = !Number.isNaN(date.getTime());

  const statusColor =
    session.status === "completed"
      ? "success"
      : session.status === "cancelled"
        ? "error"
        : "primary";

  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            gap: 2,
          }}
        >
          <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
            <Avatar src={otherStudent?.avatar || undefined}>
              {otherStudent?.name?.[0] || <PersonRoundedIcon />}
            </Avatar>

            <Box>
              <Typography
                sx={{
                  fontWeight: 700,
                }}
              >
                {otherStudent?.name || "Learning Partner"}
              </Typography>

              <Typography variant="caption" color="text.secondary">
                @{otherStudent?.username || "student"}
              </Typography>
            </Box>
          </Stack>

          <Chip
            label={session.status}
            color={statusColor}
            size="small"
            sx={{ textTransform: "capitalize", fontWeight: 600 }}
          />
        </Box>

        <Divider sx={{ my: 2 }} />

        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 700,
          }}
        >
          {session.exchangeRequest.skillToLearn?.name}{" "}
          <Typography component="span" color="text.secondary" variant="body2">
            learning session
          </Typography>
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Teaching: {session.exchangeRequest.skillOffered?.name}
        </Typography>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{ mt: 2 }}
        >
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <CalendarTodayRoundedIcon fontSize="small" color="action" />
            <Typography variant="body2">
              {isValidDate
                ? date.toLocaleString("en-IN", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })
                : "Date unavailable"}
            </Typography>
          </Stack>

          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <AccessTimeRoundedIcon fontSize="small" color="action" />
            <Typography variant="body2">{session.duration} minutes</Typography>
          </Stack>
        </Stack>

        {session.notes && (
          <Box
            sx={{
              mt: 2,
              p: 2,
              bgcolor: "action.hover",
              borderRadius: 2,
            }}
          >
            <Typography variant="body2">{session.notes}</Typography>
          </Box>
        )}

        {session.status === "scheduled" && (
          <>
            <Divider sx={{ my: 2 }} />

            <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
              {session.meetingLink && (
                <Button
                  component="a"
                  href={session.meetingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="contained"
                  startIcon={<VideoCallRoundedIcon />}
                  sx={{ textTransform: "none", borderRadius: 2 }}
                >
                  Join Meeting
                </Button>
              )}

              <Button
                color="success"
                variant="outlined"
                disabled={loading}
                startIcon={<CheckCircleRoundedIcon />}
                onClick={() => onAction(session._id, "completed")}
                sx={{ textTransform: "none", borderRadius: 2 }}
              >
                Complete
              </Button>

              <Button
                color="error"
                variant="outlined"
                disabled={loading}
                startIcon={<CancelRoundedIcon />}
                onClick={() => onAction(session._id, "cancelled")}
                sx={{ textTransform: "none", borderRadius: 2 }}
              >
                Cancel
              </Button>
            </Stack>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default SessionCard;

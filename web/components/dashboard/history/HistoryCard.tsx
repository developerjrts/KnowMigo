import {
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import CalendarTodayRoundedIcon from "@mui/icons-material/CalendarTodayRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";

import type { LearningSession } from "@/types/session.type";

interface Props {
  session: LearningSession;
  currentUserId: string;
}

const HistoryCard = ({ session, currentUserId }: Props) => {
  const partner = session.participants.find(
    (person) => person._id !== currentUserId,
  );

  const sessionDate = new Date(session.scheduledAt);

  const validDate = !Number.isNaN(sessionDate.getTime());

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
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
          }}
        >
          <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
            <Avatar src={partner?.avatar || undefined}>
              {partner?.name?.[0] || <PersonRoundedIcon />}
            </Avatar>

            <Box>
              <Typography sx={{ fontWeight: 700 }}>
                {partner?.name || "Learning Partner"}
              </Typography>

              <Typography variant="caption" color="text.secondary">
                @{partner?.username || "student"}
              </Typography>
            </Box>
          </Stack>

          <Chip
            label={session.status}
            color={session.status === "completed" ? "success" : "error"}
            size="small"
            sx={{ textTransform: "capitalize", fontWeight: 600 }}
          />
        </Box>

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
          {session.exchangeRequest?.skillToLearn?.name || "Learning session"}
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Teaching: {session.exchangeRequest?.skillOffered?.name || "—"}
        </Typography>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{ mt: 2 }}
        >
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <CalendarTodayRoundedIcon fontSize="small" color="action" />

            <Typography variant="body2">
              {validDate
                ? sessionDate.toLocaleString("en-IN", {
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
      </CardContent>
    </Card>
  );
};

export default HistoryCard;

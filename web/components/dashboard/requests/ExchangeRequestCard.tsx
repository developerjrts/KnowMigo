"use client";

import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

import SwapHorizRoundedIcon from "@mui/icons-material/SwapHorizRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";

import type {
  ExchangeRequest,
  ExchangeRequestType,
} from "@/types/exchangeRequest.type";

import RequestStatusChip from "./RequestStatusChip";

export type ExchangeRequestAction = "accept" | "reject" | "cancel";

interface ExchangeRequestCardProps {
  request: ExchangeRequest;
  type: ExchangeRequestType;
  actionLoading: boolean;
  onAction: (requestId: string, action: ExchangeRequestAction) => void;
}

const formatDate = (date: string) => {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const ExchangeRequestCard = ({
  request,
  type,
  actionLoading,
  onAction,
}: ExchangeRequestCardProps) => {
  const otherStudent =
    type === "incoming" ? request.requester : request.recipient;

  const isIncoming = type === "incoming";
  const isPending = request.status === "pending";

  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        bgcolor: "background.paper",
        transition: "border-color 0.2s ease",
        "&:hover": {
          borderColor: "primary.light",
        },
      }}
    >
      <CardContent
        sx={{
          p: { xs: 2, sm: 3 },
          "&:last-child": { pb: 3 },
        }}
      >
        {/* Student information */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{
            alignItems: { xs: "flex-start", sm: "center" },
            justifyContent: "space-between",
          }}
        >
          <Stack
            direction="row"
            spacing={1.5}
            sx={{ minWidth: 0, alignItems: "center" }}
          >
            <Avatar
              src={otherStudent.avatar || undefined}
              alt={otherStudent.name}
              sx={{
                width: 48,
                height: 48,
                flexShrink: 0,
                bgcolor: "primary.light",
                color: "primary.dark",
              }}
            >
              {otherStudent.name?.charAt(0)?.toUpperCase() || (
                <PersonRoundedIcon />
              )}
            </Avatar>

            <Box sx={{ minWidth: 0 }}>
              <Typography
                sx={{
                  overflowWrap: "anywhere",
                  fontWeight: 700,
                }}
              >
                {otherStudent.name}
              </Typography>

              <Typography variant="body2" color="text.secondary">
                @{otherStudent.username}
              </Typography>
            </Box>
          </Stack>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 1,
            }}
          >
            <RequestStatusChip status={request.status} />

            <Typography variant="caption" color="text.secondary">
              {formatDate(request.createdAt)}
            </Typography>
          </Box>
        </Stack>

        <Divider sx={{ my: 2.5 }} />

        {/* Skills exchange */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "minmax(0, 1fr) auto minmax(0, 1fr)",
            },
            alignItems: "center",
            gap: 2,
          }}
        >
          <SkillBox
            title={isIncoming ? "They want to learn" : "You want to learn"}
            skillName={request.skillToLearn.name}
            iconColor="primary.main"
          />

          <Box
            sx={{
              display: { xs: "none", sm: "flex" },
              justifyContent: "center",
              color: "primary.main",
            }}
          >
            <SwapHorizRoundedIcon fontSize="large" />
          </Box>

          <SkillBox
            title={isIncoming ? "They can teach you" : "You can teach"}
            skillName={request.skillOffered.name}
            iconColor="success.main"
          />
        </Box>

        {/* Message */}
        {request.message?.trim() && (
          <Box
            sx={{
              mt: 2,
              p: 2,
              borderRadius: 2,
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{
                fontWeight: 700,
              }}
            >
              MESSAGE
            </Typography>

            <Typography
              variant="body2"
              sx={{
                mt: 0.5,
                whiteSpace: "pre-wrap",
                overflowWrap: "anywhere",
              }}
            >
              {request.message}
            </Typography>
          </Box>
        )}

        {/* Actions */}
        {isPending && (
          <>
            <Divider sx={{ my: 2.5 }} />

            {isIncoming ? (
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1.5}
                sx={{ justifyContent: "flex-end" }}
              >
                <Button
                  color="inherit"
                  variant="outlined"
                  startIcon={<CancelOutlinedIcon />}
                  disabled={actionLoading}
                  onClick={() => onAction(request._id, "reject")}
                  sx={{ borderRadius: 2, textTransform: "none" }}
                >
                  Reject
                </Button>

                <Button
                  color="primary"
                  variant="contained"
                  startIcon={<CheckCircleOutlineRoundedIcon />}
                  disabled={actionLoading}
                  onClick={() => onAction(request._id, "accept")}
                  sx={{ borderRadius: 2, textTransform: "none" }}
                >
                  Accept Request
                </Button>
              </Stack>
            ) : (
              <Stack direction="row" sx={{ justifyContent: "flex-end" }}>
                <Button
                  color="error"
                  variant="outlined"
                  startIcon={<CancelOutlinedIcon />}
                  disabled={actionLoading}
                  onClick={() => onAction(request._id, "cancel")}
                  sx={{ borderRadius: 2, textTransform: "none" }}
                >
                  Cancel Request
                </Button>
              </Stack>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
};

const SkillBox = ({
  title,
  skillName,
  iconColor,
}: {
  title: string;
  skillName: string;
  iconColor: string;
}) => {
  return (
    <Box
      sx={{
        p: 2,
        minWidth: 0,
        borderRadius: 2,
        bgcolor: "action.hover",
      }}
    >
      <Stack direction="row" spacing={1} sx={{ mb: 1, alignItems: "center" }}>
        <SchoolRoundedIcon fontSize="small" sx={{ color: iconColor }} />

        <Typography variant="caption" color="text.secondary">
          {title}
        </Typography>
      </Stack>

      <Typography
        sx={{
          overflowWrap: "anywhere",
          fontWeight: 700,
        }}
      >
        {skillName}
      </Typography>
    </Box>
  );
};

export default ExchangeRequestCard;

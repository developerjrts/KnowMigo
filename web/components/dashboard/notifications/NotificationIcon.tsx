"use client";

import type { NotificationType } from "@/types/notification.type";

import SwapHorizRoundedIcon from "@mui/icons-material/SwapHorizRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import ChatBubbleOutlineRoundedIcon from "@mui/icons-material/ChatBubbleOutlineRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";

import { Box } from "@mui/material";

const NotificationIcon = ({ type }: { type: NotificationType }) => {
  const iconMap = {
    exchange_request: {
      icon: SwapHorizRoundedIcon,
      color: "#2563EB",
      bg: "#DBEAFE",
    },
    request_accepted: {
      icon: CheckCircleOutlineRoundedIcon,
      color: "#16A34A",
      bg: "#DCFCE7",
    },
    request_rejected: {
      icon: CancelOutlinedIcon,
      color: "#DC2626",
      bg: "#FEE2E2",
    },
    new_message: {
      icon: ChatBubbleOutlineRoundedIcon,
      color: "#7C3AED",
      bg: "#EDE9FE",
    },
    session_scheduled: {
      icon: CalendarMonthRoundedIcon,
      color: "#D97706",
      bg: "#FEF3C7",
    },
    session_completed: {
      icon: SchoolRoundedIcon,
      color: "#0891B2",
      bg: "#CFFAFE",
    },
    system: {
      icon: NotificationsNoneRoundedIcon,
      color: "#64748B",
      bg: "#F1F5F9",
    },
  };

  const config = iconMap[type] ?? iconMap.system;
  const Icon = config.icon;

  return (
    <Box
      sx={{
        width: 42,
        height: 42,
        borderRadius: 2.5,
        display: "grid",
        placeItems: "center",
        flexShrink: 0,
        color: config.color,
        bgcolor: config.bg,
      }}
    >
      <Icon />
    </Box>
  );
};

export default NotificationIcon;

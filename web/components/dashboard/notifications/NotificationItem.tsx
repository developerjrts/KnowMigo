"use client";

import type { Notification } from "@/types/notification.type";

import NotificationIcon from "./NotificationIcon";

import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

import { useRouter } from "next/navigation";

interface Props {
  notification: Notification;
  onRead: (id: string) => void;
}

const formatNotificationDate = (date: string) => {
  const value = new Date(date);

  if (Number.isNaN(value.getTime())) return "";

  return value.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
};

const NotificationItem = ({ notification, onRead }: Props) => {
  const router = useRouter();

  const handleOpen = () => {
    if (!notification.isRead) {
      onRead(notification._id);
    }

    router.push(notification.link || "/dashboard/notifications");
  };

  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: notification.isRead ? "#E2E8F0" : "#BFDBFE",
        borderRadius: 3,
        bgcolor: notification.isRead ? "#FFFFFF" : "#F8FBFF",
        transition: "0.2s",
        "&:hover": {
          borderColor: "#93C5FD",
          transform: "translateY(-1px)",
        },
      }}
    >
      <CardContent sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}>
        <Box className="flex items-start gap-3">
          {notification.sender ? (
            <Avatar
              src={notification.sender.avatar ?? undefined}
              alt={notification.sender.name}
              sx={{ width: 42, height: 42, flexShrink: 0 }}
            />
          ) : (
            <NotificationIcon type={notification.type} />
          )}

          <Box sx={{ minWidth: 0, flex: 1 }}>
            <Box className="flex items-start justify-between gap-2">
              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: 14,
                  color: "#123B70",
                }}
              >
                {notification.title}
              </Typography>

              {!notification.isRead && (
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    bgcolor: "#2563EB",
                    mt: 0.8,
                    flexShrink: 0,
                  }}
                />
              )}
            </Box>

            <Typography
              variant="body2"
              sx={{
                color: "#64748B",
                mt: 0.5,
                lineHeight: 1.6,
                overflowWrap: "anywhere",
              }}
            >
              {notification.message}
            </Typography>

            <Box className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <Typography variant="caption" sx={{ color: "#94A3B8" }}>
                {formatNotificationDate(notification.createdAt)}
              </Typography>

              <Box className="flex items-center gap-2">
                {!notification.isRead && (
                  <Button
                    size="small"
                    onClick={() => onRead(notification._id)}
                    sx={{
                      textTransform: "none",
                      fontSize: 12,
                    }}
                  >
                    Mark as read
                  </Button>
                )}

                <Button
                  size="small"
                  onClick={handleOpen}
                  sx={{
                    textTransform: "none",
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  View
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default NotificationItem;

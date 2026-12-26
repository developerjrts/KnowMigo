"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Typography,
} from "@mui/material";

import NotificationsActiveRoundedIcon from "@mui/icons-material/NotificationsActiveRounded";
import DoneAllRoundedIcon from "@mui/icons-material/DoneAllRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";

import {
  getNotifications,
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from "@/services/notification/notification.service";

import type { Notification } from "@/types/notification.type";

import NotificationItem from "@/components/dashboard/notifications/NotificationItem";

const PAGE_LIMIT = 10;

const NotificationsPage = () => {
  const router = useRouter();

  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchNotifications = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await getNotifications(page, PAGE_LIMIT);

      setNotifications(result.notifications);
      setUnreadCount(result.unreadCount);
      setTotalPages(Math.max(result.pagination.totalPages, 1));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load notifications.",
      );
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    void fetchNotifications();
  }, [fetchNotifications]);

  const handleRead = async (id: string) => {
    const notification = notifications.find((item) => item._id === id);

    if (!notification || notification.isRead) return;

    try {
      await markNotificationAsRead(id);

      setNotifications((previous) =>
        previous.map((item) =>
          item._id === id
            ? { ...item, isRead: true, readAt: new Date().toISOString() }
            : item,
        ),
      );

      setUnreadCount((count) => Math.max(0, count - 1));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to mark notification as read.",
      );
    }
  };

  const handleReadAll = async () => {
    if (unreadCount === 0) return;

    setActionLoading(true);
    setError("");

    try {
      await markAllNotificationsAsRead();

      setNotifications((previous) =>
        previous.map((item) => ({
          ...item,
          isRead: true,
          readAt: item.readAt ?? new Date().toISOString(),
        })),
      );

      setUnreadCount(0);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to update notifications.",
      );
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 1000,
        mx: "auto",
        display: "flex",
        flexDirection: "column",
        gap: 3,
      }}
    >
      <Box className="flex flex-wrap items-center justify-between gap-3">
        <Box className="flex items-center gap-3">
          <Box
            sx={{
              width: 46,
              height: 46,
              display: "grid",
              placeItems: "center",
              borderRadius: 2.5,
              bgcolor: "#DBEAFE",
              color: "#2563EB",
            }}
          >
            <NotificationsActiveRoundedIcon />
          </Box>

          <Box>
            <Typography variant="h5" sx={{ fontWeight: 800, color: "#123B70" }}>
              Notifications
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Stay updated on your learning activity.
            </Typography>
          </Box>
        </Box>

        <Box className="flex flex-wrap gap-2">
          <Button
            variant="outlined"
            startIcon={<RefreshRoundedIcon />}
            onClick={() => void fetchNotifications()}
            sx={{ textTransform: "none", borderRadius: 2 }}
          >
            Refresh
          </Button>

          <Button
            variant="contained"
            startIcon={<DoneAllRoundedIcon />}
            disabled={unreadCount === 0 || actionLoading}
            onClick={() => void handleReadAll()}
            sx={{
              textTransform: "none",
              borderRadius: 2,
              bgcolor: "#2563EB",
              boxShadow: "none",
            }}
          >
            Mark all read
          </Button>
        </Box>
      </Box>

      <Box className="flex items-center justify-between">
        <Typography variant="body2" color="text.secondary">
          {unreadCount} unread notification{unreadCount === 1 ? "" : "s"}
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" onClose={() => setError("")}>
          {error}
        </Alert>
      )}

      {loading ? (
        <Box className="flex flex-col items-center justify-center gap-2 py-16">
          <CircularProgress size={30} />
          <Typography variant="body2" color="text.secondary">
            Loading notifications...
          </Typography>
        </Box>
      ) : notifications.length > 0 ? (
        <>
          <Box className="flex flex-col gap-3">
            {notifications.map((notification) => (
              <NotificationItem
                key={notification._id}
                notification={notification}
                onRead={(id) => void handleRead(id)}
              />
            ))}
          </Box>

          <Box className="flex items-center justify-between gap-3">
            <Button
              disabled={page <= 1}
              onClick={() => setPage((current) => current - 1)}
              sx={{ textTransform: "none" }}
            >
              Previous
            </Button>

            <Typography variant="body2" color="text.secondary">
              Page {page} of {totalPages}
            </Typography>

            <Button
              disabled={page >= totalPages}
              onClick={() => setPage((current) => current + 1)}
              sx={{ textTransform: "none" }}
            >
              Next
            </Button>
          </Box>
        </>
      ) : (
        <Box
          sx={{
            py: 10,
            px: 3,
            textAlign: "center",
            bgcolor: "#FFFFFF",
            border: "1px solid #E2E8F0",
            borderRadius: 3,
          }}
        >
          <NotificationsActiveRoundedIcon
            sx={{ fontSize: 42, color: "#94A3B8", mb: 1 }}
          />

          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            No notifications yet
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            When something happens in your learning journey, you will see it
            here.
          </Typography>

          <Button
            onClick={() => router.push("/dashboard")}
            sx={{ mt: 2, textTransform: "none" }}
          >
            Back to dashboard
          </Button>
        </Box>
      )}
    </Box>
  );
};

export default NotificationsPage;

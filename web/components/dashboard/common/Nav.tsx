"use client";

import { useCallback, useEffect, useState } from "react";

import logoWithText from "@/assets/images/logo-with-text.png";
import { useUser } from "@/context/user.context";

import {
  AppBar,
  Avatar,
  Badge,
  IconButton,
  Toolbar,
  Tooltip,
  Box,
  Typography,
} from "@mui/material";

import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";

import Image from "next/image";
import { useRouter } from "next/navigation";

import { getNotifications } from "@/services/notification/notification.service";

const Nav = () => {
  const router = useRouter();
  const { user } = useUser();

  const [unreadCount, setUnreadCount] = useState(0);

  const fetchUnreadCount = useCallback(async () => {
    try {
      const result = await getNotifications(1, 1);
      setUnreadCount(result.unreadCount);
    } catch {
      // Keep the dashboard header usable if notifications are unavailable.
    }
  }, []);

  useEffect(() => {
    void fetchUnreadCount();

    const interval = window.setInterval(() => {
      void fetchUnreadCount();
    }, 60000);

    return () => window.clearInterval(interval);
  }, [fetchUnreadCount]);

  return (
    <AppBar
      position="static"
      sx={{
        boxShadow: "none",
        bgcolor: "#FFFFFF",
        color: "#123B70",
      }}
    >
      <Toolbar
        sx={{
          minHeight: "64px !important",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: { xs: 2, sm: 3 },
        }}
      >
        <Image
          src={logoWithText}
          alt="KnowMigo"
          className="w-[100px] cursor-pointer"
          onClick={() => router.push("/dashboard")}
        />

        <div className="flex items-center gap-2">
          <Tooltip title="Notifications">
            <IconButton
              onClick={() => router.push("/dashboard/notifications")}
              aria-label="Open notifications"
              sx={{ color: "#475569" }}
            >
              <Badge
                badgeContent={unreadCount}
                color="error"
                max={99}
                overlap="circular"
              >
                <NotificationsNoneRoundedIcon />
              </Badge>
            </IconButton>
          </Tooltip>

          <Tooltip title="My profile">
            <IconButton onClick={() => router.push("/dashboard/profile")}>
              <Avatar
                src={user?.avatar ?? undefined}
                alt={user?.name ?? "Profile"}
                sx={{ width: 34, height: 34 }}
              />
            </IconButton>
          </Tooltip>
        </div>
      </Toolbar>
    </AppBar>
  );
};

export default Nav;

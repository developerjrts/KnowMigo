"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";

import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Typography,
} from "@mui/material";

import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";

import Nav from "@/components/dashboard/common/Nav";
import Sidebar from "@/components/dashboard/common/Sidebar";
import MobileNavigation from "@/components/dashboard/common/MobileNavigation";

import { useUser } from "@/context/user.context";

const DashboardLayout = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  const { user, loading, error, refreshUser } = useUser();

  useEffect(() => {
    if (!loading && !user && !error) {
      router.replace("/auth/sign-in");
    }
  }, [loading, user, error, router]);

  if (loading || (!user && !error)) {
    return (
      <Box
        sx={{
          height: "100dvh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (!user && error) {
    return (
      <Box
        sx={{
          height: "100dvh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: 3,
        }}
      >
        <Box sx={{ width: "100%", maxWidth: 420, textAlign: "center" }}>
          <Alert severity="error" sx={{ mb: 3, textAlign: "left" }}>
            {error}
          </Alert>

          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
            }}
            gutterBottom
          >
            Unable to load your account
          </Typography>

          <Typography color="text.secondary" variant="body2">
            Check your internet connection and try again.
          </Typography>

          <Button
            variant="contained"
            startIcon={<RefreshRoundedIcon />}
            onClick={refreshUser}
            sx={{ mt: 3, borderRadius: 2 }}
          >
            Retry
          </Button>
        </Box>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        width: "100%",
        height: "100dvh",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        bgcolor: "#F8FAFC",
      }}
    >
      {/* Header: connected directly to sidebar */}
      <Box
        component="header"
        sx={{
          width: "100%",
          height: 64,
          minHeight: 64,
          flexShrink: 0,
          bgcolor: "#FFFFFF",
          position: "relative",
          zIndex: 1100,
        }}
      >
        <Nav />
      </Box>

      {/* Dashboard body */}
      <Box
        sx={{
          display: "flex",
          flex: 1,
          minHeight: 0,
          width: "100%",
          overflow: "hidden",
          bgcolor: "#F8FAFC",
        }}
      >
        {/* Desktop sidebar */}
        <Box
          component="aside"
          sx={{
            display: { xs: "none", md: "block" },
            width: 260,
            minWidth: 260,
            height: "100%",
            flexShrink: 0,
            overflow: "hidden",
            bgcolor: "#FFFFFF",
            borderRight: "1px solid #E2E8F0",
          }}
        >
          <Sidebar />
        </Box>

        {/* Main content: only this area scrolls */}
        <Box
          component="main"
          className="border-t border-l border-gray-400 border rounded-tl-lg"
          sx={{
            flex: 1,
            minWidth: 0,
            minHeight: 0,
            height: "100%",
            overflowY: "auto",
            overflowX: "hidden",
            bgcolor: "#3b82f61a",
            p: { xs: 2, sm: 3, md: 4 },
            pb: { xs: "100px", md: 4 },

            overscrollBehaviorY: "contain",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {children}
        </Box>
      </Box>

      {/* Mobile bottom navigation */}
      <MobileNavigation />
    </Box>
  );
};

export default DashboardLayout;

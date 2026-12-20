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
      <Box className="flex min-h-screen items-center justify-center">
        <CircularProgress />
      </Box>
    );
  }

  if (!user && error) {
    return (
      <Box className="flex min-h-screen items-center justify-center p-5">
        <Box className="w-full max-w-md text-center">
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
    <Box className="flex min-h-screen flex-col bg-[#F8FAFC]">
      <Nav />

      <Box className="flex min-h-0 flex-1">
        <Box
          component="aside"
          sx={{
            display: { xs: "none", md: "block" },
            height: "calc(100vh - 64px)",
            position: "sticky",
            top: 64,
          }}
        >
          <Sidebar />
        </Box>

        <Box
          component="main"
          className="min-w-0 flex-1 overflow-x-hidden border-t border-l border-gray-400 rounded-lg"
          sx={{
            p: { xs: 2, sm: 3, md: 4 },
            pb: { xs: "100px", md: 4 },
            // borderTop: 1,
            // borderLeft: { xs: 0, md: 1 },
            // borderColor: "#acacac",
            // borderRadius: { xs: 0, md: 2 },
          }}
        >
          {children}
        </Box>
      </Box>

      <MobileNavigation />
    </Box>
  );
};

export default DashboardLayout;

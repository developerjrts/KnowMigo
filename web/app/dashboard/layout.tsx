"use client";

import { ReactNode } from "react";

import Nav from "@/components/dashboard/common/Nav";
import Sidebar from "@/components/dashboard/common/Sidabar";
import MobileNavigation from "@/components/dashboard/common/MobileNavigation";

import { useUser } from "@/context/user.context";

import { Box, CircularProgress } from "@mui/material";

const DashboardLayout = ({ children }: { children: ReactNode }) => {
  const { loading } = useUser();

  if (loading) {
    return (
      <Box className="flex h-screen items-center justify-center">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box className="flex min-h-screen flex-col bg-[#F8FAFC]">
      {/* Top navigation */}
      <Nav />

      <Box className="flex min-h-0 flex-1">
        {/* Desktop sidebar */}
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

        {/* Dashboard content */}
        <Box
          component="main"
          className="min-w-0 flex-1 overflow-x-hidden"
          sx={{
            p: { xs: 2, sm: 3, md: 4 },
            pb: {
              xs: "100px",
              md: 4,
            },
            borderTop: 1,
            borderLeft: { xs: 0, md: 1 },
            borderColor: "divider",
            borderRadius: { xs: 0, md: 2 },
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

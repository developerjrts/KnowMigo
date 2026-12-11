"use client";

import Nav from "@/components/dashboard/common/Nav";
import Sidebar from "@/components/dashboard/common/Sidabar";
import { useUser } from "@/context/user.context";
import { Box, CircularProgress } from "@mui/material";
import { ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";

const DashboardLayout = ({ children }: { children: ReactNode }) => {
  const { user, loading, isLoggedIn } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isLoggedIn) {
      router.replace("/auth/sign-in");
    }
  }, [loading, isLoggedIn, router]);

  if (loading || !isLoggedIn) {
    return (
      <Box className="h-screen flex justify-center items-center">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <Nav />

      <div className="flex flex-1 min-h-0">
        <aside className="hidden md:block h-[calc(100vh-64px)] sticky top-16">
          <Sidebar />
        </aside>

        <main className="flex-1 border-t border-l border-gray-200 rounded-md min-w-0 p-2 md:p-6 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

"use client";

import Nav from "@/components/common/Nav";
import Sidebar from "@/components/common/Sidabar";
import { useAdmin } from "@/context/admin.context";
import { Box, CircularProgress } from "@mui/material";
import { ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";

const DashboardLayout = ({ children }: { children: ReactNode }) => {
  const { loading, isLoggedIn } = useAdmin();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isLoggedIn) {
      router.replace("/");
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

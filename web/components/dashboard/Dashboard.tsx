"use client";
import { useUser } from "@/context/user.context";
import { Box, CircularProgress } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Welcome from "./Welcome";

const Dashboard = () => {
  const { loading } = useUser();

  if (loading) {
    return (
      <Box className="h-screen flex justify-center items-center">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box className="flex w-full flex-col gap-2">
      <Welcome />
    </Box>
  );
};

export default Dashboard;

"use client";
import { Box, CircularProgress } from "@mui/material";
import Cards from "./Cards";
import HeroSection from "./HeroSection";
import Steps from "./Steps";
import Advantages from "./Advantages";
import { useUser } from "../../../context/user.context";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

const Landing = () => {
  const { loading, isLoggedIn } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!loading && isLoggedIn) {
      router.replace("/dashboard");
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
    <Box className="flex flex-col gap-2">
      <HeroSection />
      <Cards />
      <Steps />
      <Advantages />
    </Box>
  );
};

export default Landing;

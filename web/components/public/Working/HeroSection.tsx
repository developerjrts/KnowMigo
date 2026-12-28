"use client";

import { Box, Button } from "@mui/material";
import { useRouter } from "next/navigation";

import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import ArrowDownwardRoundedIcon from "@mui/icons-material/ArrowDownwardRounded";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";

const HeroSection = () => {
  const router = useRouter();

  return (
    <Box className="flex flex-col md:flex-row bg-gradient-to-r from-[#3b82f61a] via-gray-100 to-white text-[#222]">
      <Box className="md:w-[55%] w-full p-8 md:p-12 flex flex-col gap-5 justify-center">
        <p className="py-2 px-4 bg-blue-500/10 text-blue-500 flex gap-2 items-center rounded-full w-fit font-semibold">
          <AutoAwesomeIcon />
          How KnowMigo Works
        </p>

        <h1 className="text-4xl md:text-5xl font-bold text-[#002550] leading-tight">
          Learn Something New.
          <br />
          <span className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Teach Something You Know.
          </span>
        </h1>

        <p className="text-lg md:text-xl text-gray-600">
          KnowMigo makes peer-to-peer learning simple. Connect with students,
          exchange skills, and grow together without paying for every learning
          opportunity.
        </p>

        <Box className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="contained"
            onClick={() => router.push("/auth/sign-up")}
            sx={{
              textTransform: "none",
              px: 3,
              py: 1.3,
              borderRadius: "8px",
            }}
          >
            Get Started
          </Button>

          <Button
            variant="outlined"
            onClick={() =>
              document.getElementById("steps")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              })
            }
            endIcon={<ArrowDownwardRoundedIcon />}
            sx={{
              textTransform: "none",
              px: 3,
              py: 1.3,
              borderRadius: "8px",
            }}
          >
            Explore the Process
          </Button>
        </Box>

        <p className="flex items-center gap-2 text-[#444] font-semibold">
          <GroupsOutlinedIcon className="text-blue-500" />
          Built around students helping students
        </p>
      </Box>

      <Box className="md:w-[45%] w-full flex items-center justify-center p-8 md:p-12">
        <Box className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-blue-100 p-6 md:p-8">
          <Box className="flex justify-between items-center mb-6">
            <Box>
              <p className="text-sm text-gray-500">The KnowMigo approach</p>
              <h2 className="text-2xl font-bold text-[#002550]">
                Skill Exchange
              </h2>
            </Box>

            <Box className="bg-blue-500/10 text-blue-600 p-3 rounded-xl">
              <GroupsOutlinedIcon sx={{ fontSize: 30 }} />
            </Box>
          </Box>

          <Box className="flex items-center gap-4 p-4 rounded-xl bg-blue-50 mb-4">
            <Box className="bg-blue-600 text-white rounded-full w-11 h-11 flex items-center justify-center font-bold">
              A
            </Box>

            <Box className="flex-1">
              <p className="font-bold text-[#002550]">Student A</p>
              <p className="text-sm text-gray-600">Offers: Web Development</p>
            </Box>
          </Box>

          <Box className="flex justify-center py-2">
            <Box className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-semibold">
              Exchange Knowledge
            </Box>
          </Box>

          <Box className="flex items-center gap-4 p-4 rounded-xl bg-purple-50 mt-4">
            <Box className="bg-purple-600 text-white rounded-full w-11 h-11 flex items-center justify-center font-bold">
              B
            </Box>

            <Box className="flex-1">
              <p className="font-bold text-[#002550]">Student B</p>
              <p className="text-sm text-gray-600">Offers: UI/UX Design</p>
            </Box>
          </Box>

          <p className="text-center text-sm text-gray-500 mt-6">
            Both students teach and learn.
          </p>
        </Box>
      </Box>
    </Box>
  );
};

export default HeroSection;

"use client";

import { Box, Button } from "@mui/material";
import { useRouter } from "next/navigation";

import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";

const SubFooter = () => {
  const router = useRouter();

  return (
    <Box className="p-4 md:p-10">
      <Box className="p-8 md:p-16 flex flex-col gap-5 rounded-xl bg-gradient-to-r from-blue-800 via-blue-700 to-blue-500">
        <p className="text-white flex items-center gap-2 w-fit py-2 px-4 rounded-full bg-white/10 font-semibold">
          <GroupsOutlinedIcon />
          Start Your Journey
        </p>

        <h2 className="md:w-[70%] text-white font-bold text-3xl md:text-5xl">
          Your Skills Can Help Someone. Their Skills Can Help You.
        </h2>

        <p className="text-lg md:text-xl md:w-[75%] text-blue-100">
          Become part of a community where students teach, learn, collaborate,
          and grow together. Your next learning opportunity could start with a
          simple connection.
        </p>

        <Box className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="contained"
            endIcon={<ArrowForwardRoundedIcon />}
            onClick={() => router.push("/auth/sign-up")}
            sx={{
              textTransform: "none",
              backgroundColor: "#FFF",
              color: "#002550",
              px: 3,
              py: 1.3,
              "&:hover": {
                backgroundColor: "#eff6ff",
              },
            }}
          >
            Join KnowMigo
          </Button>

          <Button
            variant="outlined"
            onClick={() => router.push("/about")}
            sx={{
              textTransform: "none",
              borderColor: "#FFF",
              color: "#FFF",
              px: 3,
              py: 1.3,
              "&:hover": {
                borderColor: "#FFF",
                backgroundColor: "rgba(255,255,255,0.1)",
              },
            }}
          >
            About KnowMigo
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default SubFooter;

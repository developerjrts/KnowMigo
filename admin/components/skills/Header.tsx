"use client";
import { Box, Button, CircularProgress } from "@mui/material";
import React, { useEffect, useState } from "react";
import CategoryIcon from "@mui/icons-material/Category";
import Heading from "../common/Heading";
import getSkills from "@/service/skills/get.skills";
import { Skill } from "@/types/skill.type";

interface props {
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Header = ({ setOpen }: props) => {
  const [loading, setLoading] = useState(false);
  const [skills, setSkills] = useState<Skill[]>([]);

  useEffect(() => {
    getSkills({ setLoading })
      .then((data) => {
        if (data) {
          setSkills(data);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <Box className="flex flex-col gap-4">
      <Box className="flex justify-between items-center p-4">
        <Box className="w-[60%] flex flex-col gap-2">
          <Heading text="Skills Management" />
          <p className="text-xl">
            Organize skills and subskills to make skill discovery easier for
            students.
          </p>
        </Box>
        <Box className="flex items-center gap-4">
          <Button
            variant="outlined"
            color="primary"
            className="border-gray-200 border"
            sx={{
              backgroundColor: "white",
            }}
          >
            Manage Display Order
          </Button>
          <Button
            onClick={() => setOpen(true)}
            variant="contained"
            color="primary"
          >
            + New Skill
          </Button>
        </Box>
      </Box>
      <Box className="flex justify-between items-center">
        <Box className="rounded-lg p-6 bg-white border-gray-200 border shadow-md w-fit">
          <h1 className="text-lg text-[#333] flex items-center gap-2">
            Total Categories{" "}
            <CategoryIcon
              className="text-blue-500 bg-blue-500/20 rounded-md p-2"
              sx={{
                fontSize: "2.5rem",
              }}
            />
          </h1>
          <h1 className="text-4xl text-[#333] font-bold">
            {loading ? <CircularProgress /> : skills.length}
          </h1>
        </Box>
      </Box>
    </Box>
  );
};

export default Header;

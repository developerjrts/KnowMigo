"use client";
import { Box } from "@mui/material";
import { useState } from "react";
import Header from "./Header";
import NewSkill from "./NewSkill";

const SkillManagement = () => {
  const [open, setOpen] = useState(false);

  return (
    <Box className="h-screen overflow-y-scroll">
      <Header setOpen={setOpen} />
      <NewSkill open={open} setOpen={setOpen} />
    </Box>
  );
};

export default SkillManagement;

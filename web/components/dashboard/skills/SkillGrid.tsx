"use client";

import { Box, Typography } from "@mui/material";

import SearchOffRoundedIcon from "@mui/icons-material/SearchOffRounded";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";

import type { SkillOption } from "@/services/skills/getApprovedSkills.service";
import SkillCard from "./SkillCard";

interface SkillGridProps {
  skills: SkillOption[];
  onSkillClick: (skill: SkillOption) => void;
}

const SkillGrid = ({ skills, onSkillClick }: SkillGridProps) => {
  if (skills.length === 0) {
    return (
      <Box className="flex min-h-[280px] flex-col items-center justify-center gap-3 text-center">
        <SearchOffRoundedIcon
          sx={{
            fontSize: 52,
            color: "text.disabled",
          }}
        />

        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
          }}
        >
          No skills found
        </Typography>

        <Typography variant="body2" color="text.secondary" className="max-w-md">
          We couldn't find any skills matching your search. Try another keyword
          or select a different category.
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          lg: "repeat(3, minmax(0, 1fr))",
        },
        gap: 2.5,
      }}
    >
      {skills.map((skill) => (
        <SkillCard key={skill._id} skill={skill} onClick={onSkillClick} />
      ))}
    </Box>
  );
};

export default SkillGrid;

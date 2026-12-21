"use client";

import { Box, FormControl, InputLabel, MenuItem, Select } from "@mui/material";

import type { SkillOption } from "@/services/skills/getApprovedSkills.service";
import type { StudentSkillType } from "@/services/user/getStudents.service";

interface StudentFiltersProps {
  skills: SkillOption[];
  selectedSkill: string;
  type: StudentSkillType;
  loading?: boolean;
  onSkillChange: (skillId: string) => void;
  onTypeChange: (type: StudentSkillType) => void;
}

const StudentFilters = ({
  skills,
  selectedSkill,
  type,
  loading = false,
  onSkillChange,
  onTypeChange,
}: StudentFiltersProps) => {
  return (
    <Box className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <FormControl fullWidth size="small">
        <InputLabel id="student-skill-filter">Filter by skill</InputLabel>

        <Select
          labelId="student-skill-filter"
          value={selectedSkill}
          label="Filter by skill"
          disabled={loading}
          onChange={(event) => onSkillChange(event.target.value)}
        >
          <MenuItem value="">All skills</MenuItem>

          {skills.map((skill) => (
            <MenuItem key={skill._id} value={skill._id}>
              {skill.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl fullWidth size="small">
        <InputLabel id="student-type-filter">Skill preference</InputLabel>

        <Select
          labelId="student-type-filter"
          value={type}
          label="Skill preference"
          onChange={(event) =>
            onTypeChange(event.target.value as StudentSkillType)
          }
        >
          <MenuItem value="all">All students</MenuItem>
          <MenuItem value="offered">Offering this skill</MenuItem>
          <MenuItem value="wanted">Wanting to learn this skill</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
};

export default StudentFilters;

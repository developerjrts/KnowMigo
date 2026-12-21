"use client";

import { Box, Typography } from "@mui/material";
import StudentSearch from "./StudentSearch";

interface StudentsHeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
}

const StudentsHeader = ({ search, onSearchChange }: StudentsHeaderProps) => {
  return (
    <Box className="flex flex-col gap-5">
      <Box className="flex flex-col gap-2">
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
          }}
        >
          Explore Students
        </Typography>

        <Typography color="text.secondary">
          Connect with students, exchange knowledge, and learn together.
        </Typography>
      </Box>

      <StudentSearch search={search} onSearchChange={onSearchChange} />
    </Box>
  );
};

export default StudentsHeader;

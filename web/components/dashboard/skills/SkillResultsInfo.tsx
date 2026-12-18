"use client";

import { Box, Typography } from "@mui/material";

interface SkillResultsInfoProps {
  total: number;
  page: number;
  limit: number;
}

const SkillResultsInfo = ({ total, page, limit }: SkillResultsInfoProps) => {
  const start = total === 0 ? 0 : (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  return (
    <Box className="flex flex-wrap items-center justify-between gap-2">
      <Typography variant="body2" color="text.secondary">
        {total === 0
          ? "No skills available"
          : `Showing ${start}–${end} of ${total} skills`}
      </Typography>
    </Box>
  );
};

export default SkillResultsInfo;

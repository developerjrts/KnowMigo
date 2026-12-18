"use client";

import { Box, Pagination, Typography } from "@mui/material";

interface SkillPaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const SkillPagination = ({
  page,
  totalPages,
  onPageChange,
}: SkillPaginationProps) => {
  if (totalPages <= 1) return null;

  return (
    <Box className="flex flex-col items-center justify-center gap-2 py-6">
      <Pagination
        count={totalPages}
        page={page}
        onChange={(_, value) => onPageChange(value)}
        color="primary"
        shape="rounded"
        siblingCount={1}
        boundaryCount={1}
        showFirstButton
        showLastButton
      />

      <Typography variant="caption" color="text.secondary">
        Page {page} of {totalPages}
      </Typography>
    </Box>
  );
};

export default SkillPagination;

"use client";

import { Box, Pagination } from "@mui/material";

interface StudentPaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const StudentPagination = ({
  page,
  totalPages,
  onPageChange,
}: StudentPaginationProps) => {
  if (totalPages <= 1) return null;

  return (
    <Box className="flex justify-center py-4">
      <Pagination
        count={totalPages}
        page={page}
        onChange={(_, newPage) => onPageChange(newPage)}
        color="primary"
        shape="rounded"
      />
    </Box>
  );
};

export default StudentPagination;

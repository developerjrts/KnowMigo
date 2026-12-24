"use client";

import { Box, Pagination } from "@mui/material";

interface RequestsPaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

const RequestsPagination = ({
  page,
  totalPages,
  onChange,
}: RequestsPaginationProps) => {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        pt: 2,
      }}
    >
      <Pagination
        count={totalPages}
        page={page}
        onChange={(_, value) => onChange(value)}
        color="primary"
        shape="rounded"
      />
    </Box>
  );
};

export default RequestsPagination;

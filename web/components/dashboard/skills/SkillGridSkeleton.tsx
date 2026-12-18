"use client";

import { Box, Skeleton } from "@mui/material";

const SkillGridSkeleton = () => {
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
      {Array.from({ length: 6 }).map((_, index) => (
        <Box
          key={index}
          className="flex flex-col gap-4 p-5"
          sx={{
            border: 1,
            borderColor: "divider",
            borderRadius: 3,
            minHeight: 240,
          }}
        >
          <Skeleton variant="rounded" width={48} height={48} />

          <Box className="flex flex-col gap-2">
            <Skeleton variant="text" width="65%" height={32} />
            <Skeleton variant="text" width="100%" />
            <Skeleton variant="text" width="85%" />
          </Box>

          <Box className="flex gap-2">
            <Skeleton variant="rounded" width={110} height={26} />
            <Skeleton variant="rounded" width={100} height={26} />
          </Box>

          <Box className="flex gap-2">
            <Skeleton variant="text" width={55} />
            <Skeleton variant="text" width={65} />
            <Skeleton variant="text" width={50} />
          </Box>
        </Box>
      ))}
    </Box>
  );
};

export default SkillGridSkeleton;

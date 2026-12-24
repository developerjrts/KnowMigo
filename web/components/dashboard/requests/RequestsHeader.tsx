"use client";

import { Box, Stack, Typography } from "@mui/material";
import SwapHorizRoundedIcon from "@mui/icons-material/SwapHorizRounded";

const RequestsHeader = () => {
  return (
    <Stack direction="row" spacing={2} sx={{ mb: 1, alignItems: "center" }}>
      <Box
        sx={{
          width: 46,
          height: 46,
          flexShrink: 0,
          display: "grid",
          placeItems: "center",
          borderRadius: 2.5,
          bgcolor: "#DBEAFE",
          color: "#2563EB",
        }}
      >
        <SwapHorizRoundedIcon />
      </Box>

      <Box sx={{ minWidth: 0 }}>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 800,
            color: "text.primary",
          }}
        >
          Exchange Requests
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Manage your learning and teaching exchange requests.
        </Typography>
      </Box>
    </Stack>
  );
};

export default RequestsHeader;

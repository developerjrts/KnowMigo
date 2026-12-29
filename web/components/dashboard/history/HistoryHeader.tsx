"use client";

import { Box, Button, Typography } from "@mui/material";

import HistoryRoundedIcon from "@mui/icons-material/HistoryRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";

interface Props {
  loading: boolean;
  onRefresh: () => void;
}

const HistoryHeader = ({ loading, onRefresh }: Props) => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: { xs: "flex-start", sm: "center" },
        flexDirection: { xs: "column", sm: "row" },
        gap: 2,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        <Box
          sx={{
            width: 46,
            height: 46,
            display: "grid",
            placeItems: "center",
            borderRadius: 2.5,
            bgcolor: "#DBEAFE",
            color: "#2563EB",
          }}
        >
          <HistoryRoundedIcon />
        </Box>

        <Box>
          <Typography variant="h5" sx={{ fontWeight: 800, color: "#123B70" }}>
            Learning History
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Review your completed and cancelled learning sessions.
          </Typography>
        </Box>
      </Box>

      <Button
        variant="outlined"
        startIcon={<RefreshRoundedIcon />}
        onClick={onRefresh}
        disabled={loading}
        sx={{ textTransform: "none", borderRadius: 2 }}
      >
        Refresh
      </Button>
    </Box>
  );
};

export default HistoryHeader;

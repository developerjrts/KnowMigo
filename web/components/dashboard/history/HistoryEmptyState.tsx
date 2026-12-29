import { Box, Typography } from "@mui/material";

import HistoryRoundedIcon from "@mui/icons-material/HistoryRounded";

const HistoryEmptyState = () => {
  return (
    <Box
      sx={{
        py: 9,
        px: 3,
        textAlign: "center",
        border: "1px dashed",
        borderColor: "divider",
        borderRadius: 3,
      }}
    >
      <HistoryRoundedIcon
        sx={{ fontSize: 46, color: "text.secondary", mb: 1 }}
      />

      <Typography variant="h6" sx={{ fontWeight: 700 }}>
        No learning history yet
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        Your completed and cancelled sessions will appear here.
      </Typography>
    </Box>
  );
};

export default HistoryEmptyState;

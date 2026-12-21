import { Box, Typography } from "@mui/material";

const SettingsHeader = () => {
  return (
    <Box className="mb-6">
      <Typography
        variant="h4"
        component="h1"
        sx={{
          fontWeight: 700,
        }}
        className="text-gray-900"
      >
        Settings
      </Typography>

      <Typography
        variant="body2"
        className="mt-2 text-gray-500 dark:text-gray-400"
      >
        Manage your account, privacy, notifications, appearance, and security
        preferences.
      </Typography>
    </Box>
  );
};

export default SettingsHeader;

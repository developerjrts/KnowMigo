import { Alert, Box, Typography } from "@mui/material";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";

const NotificationSettings = () => {
  return (
    <Box className="space-y-6 text-[#FFF]">
      <Box>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
          }}
        >
          Notification Settings
        </Typography>
        <Typography variant="body2" color="text.secondary" className="mt-1">
          Manage how KnowMigo communicates updates and activities.
        </Typography>
      </Box>

      <Box className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 px-5 py-12 text-center dark:border-gray-700">
        <NotificationsNoneOutlinedIcon
          sx={{ fontSize: 42 }}
          className="mb-3 text-gray-400"
        />

        <Typography
          sx={{
            fontWeight: 700,
          }}
        >
          Notification preferences are coming soon
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          className="mt-2 max-w-sm"
        >
          Notification preferences will be available when notification settings
          and delivery options are implemented.
        </Typography>
      </Box>

      <Alert severity="info">
        No notification preferences are currently stored or updated by the
        backend.
      </Alert>
    </Box>
  );
};

export default NotificationSettings;

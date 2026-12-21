"use client";

import { Alert, Box, Chip, Typography } from "@mui/material";
import { useUser } from "@/context/user.context";

const PrivacySettings = () => {
  const { user, loading, error } = useUser();

  if (loading) {
    return (
      <Typography color="text.secondary">
        Loading privacy settings...
      </Typography>
    );
  }

  if (error || !user) {
    return <Alert severity="error">Unable to load privacy information.</Alert>;
  }

  return (
    <Box className="space-y-6 text-[#FFF]">
      <Box>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
          }}
        >
          Privacy Settings
        </Typography>
        <Typography variant="body2" color="text.secondary" className="mt-1">
          Review the privacy information associated with your account.
        </Typography>
      </Box>

      <Box className="rounded-xl border border-gray-200 p-4 dark:border-gray-800">
        <Box className="flex flex-wrap items-center justify-between gap-3">
          <Box>
            <Typography
              sx={{
                fontWeight: 700,
              }}
            >
              Profile visibility
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Your current profile visibility setting.
            </Typography>
          </Box>

          <Chip
            label={user.visibility === "public" ? "Public" : "Private"}
            color={user.visibility === "public" ? "success" : "default"}
            size="small"
          />
        </Box>

        <Typography variant="body2" color="text.secondary" className="mt-3">
          {user.visibility === "public"
            ? "Your profile is currently marked as public."
            : "Your profile is currently marked as private."}
        </Typography>
      </Box>

      <Alert severity="info">
        Privacy controls are currently read-only. Changing profile visibility
        will require a dedicated backend endpoint.
      </Alert>
    </Box>
  );
};

export default PrivacySettings;

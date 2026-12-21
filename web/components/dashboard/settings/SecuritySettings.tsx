"use client";

import { Alert, Box, Chip, Typography } from "@mui/material";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import { useUser } from "@/context/user.context";

const SecuritySettings = () => {
  const { user, loading, error } = useUser();

  if (loading) {
    return (
      <Typography color="text.secondary">
        Loading security information...
      </Typography>
    );
  }

  if (error || !user) {
    return <Alert severity="error">Unable to load security information.</Alert>;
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
          Security Settings
        </Typography>
        <Typography variant="body2" color="text.secondary" className="mt-1">
          Review your account verification and security information.
        </Typography>
      </Box>

      <Box className="space-y-4">
        <Box className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 p-4 dark:border-gray-800">
          <Box className="flex items-center gap-3">
            <VerifiedUserOutlinedIcon className="text-gray-500" />
            <Box>
              <Typography
                sx={{
                  fontWeight: 600,
                }}
              >
                Email verification
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Verification status of your email address.
              </Typography>
            </Box>
          </Box>

          <Chip
            label={user.isVerified ? "Verified" : "Not verified"}
            color={user.isVerified ? "success" : "warning"}
            size="small"
          />
        </Box>

        <Box className="flex items-center gap-3 rounded-xl border border-gray-200 p-4 dark:border-gray-800">
          <SecurityOutlinedIcon className="text-gray-500" />

          <Box>
            <Typography
              sx={{
                fontWeight: 600,
              }}
            >
              Account status
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Current status of your KnowMigo account.
            </Typography>
            <Typography
              variant="body2"
              sx={{
                fontWeight: 600,
              }}
              className="mt-1 capitalize"
            >
              {user.accountStatus}
            </Typography>
          </Box>
        </Box>
      </Box>

      <Alert severity="info">
        Password changes, active session management, and two-factor
        authentication are not yet available through the current backend API.
      </Alert>
    </Box>
  );
};

export default SecuritySettings;

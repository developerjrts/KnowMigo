"use client";

import { useUser } from "@/context/user.context";
import { Box, Typography, LinearProgress, Avatar } from "@mui/material";

interface ProfileFormHeaderProps {
  title?: string;
  description?: string;
  progress?: number;
  showProgress?: boolean;
}

const ProfileFormHeader = ({
  title = "Complete your profile",
  description = "Tell us a little about yourself so others can know you better.",
  progress = 0,
  showProgress = true,
}: ProfileFormHeaderProps) => {
  const { user } = useUser();

  return (
    <Box className="w-full space-y-5">
      <Box className="flex items-center gap-3">
        <Avatar
          sx={{
            width: 80,
            height: 80,
          }}
          src={user?.avatar ?? undefined}
        />

        <Box className="flex-1">
          <Typography variant="h5" className="font-bold tracking-tight">
            {title}
          </Typography>

          <Typography variant="body2" color="text.secondary" className="mt-1">
            {description}
          </Typography>
        </Box>
      </Box>

      {showProgress && (
        <Box className="space-y-2">
          <Box className="flex items-center justify-between">
            <Typography
              variant="body2"
              sx={{
                fontWeight: 600,
              }}
            >
              Profile completion
            </Typography>

            <Typography
              variant="body2"
              sx={{
                fontWeight: 600,
              }}
              color="primary"
            >
              {Math.min(100, Math.max(0, progress))}%
            </Typography>
          </Box>

          <LinearProgress
            variant="determinate"
            value={Math.min(100, Math.max(0, progress))}
            className="h-2 rounded-full"
          />
        </Box>
      )}
    </Box>
  );
};

export default ProfileFormHeader;

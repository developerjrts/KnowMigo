"use client";

import Link from "next/link";

import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Typography,
} from "@mui/material";

import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import AccountDetailsCard from "../Profile/AccountDetailsCard";
import { useUser } from "@/context/user.context";

const AccountSettings = () => {
  const { user, loading, error } = useUser();

  if (loading) {
    return (
      <Box className="flex min-h-60 items-center justify-center">
        <CircularProgress size={28} />
      </Box>
    );
  }

  if (error || !user) {
    return (
      <Alert severity="error">
        Unable to load your account information. Please try again.
      </Alert>
    );
  }

  return (
    <Box className="space-y-6">
      {/* Section Header */}
      <Box className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <Box>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
            }}
            className="text-gray-900 dark:text-white"
          >
            Account Information
          </Typography>

          <Typography
            variant="body2"
            className="mt-1 text-gray-500 dark:text-gray-400"
          >
            View and manage your personal account information.
          </Typography>
        </Box>

        <Button
          component={Link}
          href="/dashboard/profile/edit"
          variant="outlined"
          startIcon={<EditOutlinedIcon />}
          className="normal-case"
        >
          Edit Profile
        </Button>
      </Box>

      {/* Account Summary */}
      <Box className="rounded-xl border border-gray-200 p-4 dark:border-gray-800 sm:p-5">
        <Box className="flex flex-col gap-1">
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 600,
            }}
            className="text-gray-900 dark:text-white"
          >
            {user.name}
          </Typography>

          <Typography
            variant="body2"
            className="text-gray-500 dark:text-gray-400"
          >
            @{user.username}
          </Typography>

          <Typography
            variant="body2"
            className="mt-2 break-all text-gray-600 dark:text-gray-300"
          >
            {user.email}
          </Typography>
        </Box>
      </Box>

      {/* Existing Account Details */}
      <AccountDetailsCard user={user} />
    </Box>
  );
};

export default AccountSettings;

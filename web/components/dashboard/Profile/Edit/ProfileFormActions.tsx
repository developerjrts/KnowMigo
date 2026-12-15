"use client";

import { Box, Button, CircularProgress, Typography } from "@mui/material";

import SaveOutlined from "@mui/icons-material/SaveOutlined";
import CloseOutlined from "@mui/icons-material/CloseOutlined";
import CheckCircleOutline from "@mui/icons-material/CheckCircleOutlined";

interface ProfileFormActionsProps {
  mode?: "create" | "edit";
  loading?: boolean;
  disabled?: boolean;
  onSubmit: () => void;
  onCancel?: () => void;
}

const ProfileFormActions = ({
  mode = "create",
  loading = false,
  disabled = false,
  onSubmit,
  onCancel,
}: ProfileFormActionsProps) => {
  const isEdit = mode === "edit";

  return (
    <Box className="flex flex-col gap-3 border-t border-gray-200 pt-5 dark:border-gray-700 sm:flex-row sm:items-center sm:justify-between">
      <Typography variant="caption" color="text.secondary">
        Your information helps build your learning community.
      </Typography>

      <Box className="flex flex-col-reverse gap-2 sm:flex-row">
        {onCancel && (
          <Button
            variant="outlined"
            color="inherit"
            startIcon={<CloseOutlined />}
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </Button>
        )}

        <Button
          variant="contained"
          onClick={onSubmit}
          disabled={disabled || loading}
          startIcon={
            loading ? (
              <CircularProgress size={17} color="inherit" />
            ) : isEdit ? (
              <SaveOutlined />
            ) : (
              <CheckCircleOutline />
            )
          }
        >
          {loading ? "Saving..." : isEdit ? "Save Changes" : "Complete Profile"}
        </Button>
      </Box>
    </Box>
  );
};

export default ProfileFormActions;

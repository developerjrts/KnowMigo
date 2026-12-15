"use client";

import { Box, TextField, Typography } from "@mui/material";

import EditNoteOutlined from "@mui/icons-material/EditNoteOutlined";

interface AboutSectionProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  maxLength?: number;
}

const AboutSection = ({
  value,
  onChange,
  error,
  maxLength = 500,
}: AboutSectionProps) => {
  const remainingCharacters = maxLength - value.length;

  return (
    <Box className="w-full space-y-4">
      <Box className="space-y-1">
        <Box className="flex items-center gap-2">
          <EditNoteOutlined color="primary" />

          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
            }}
          >
            About you
          </Typography>
        </Box>

        <Typography variant="body2" color="text.secondary">
          Share your interests, experience and what you love learning or
          teaching.
        </Typography>
      </Box>

      <TextField
        fullWidth
        multiline
        minRows={5}
        maxRows={8}
        label="About me"
        placeholder="Hi! I'm a passionate learner interested in technology, programming and sharing knowledge..."
        value={value}
        onChange={(event) => onChange(event.target.value.slice(0, maxLength))}
        error={!!error}
        helperText={
          error ||
          "Write a short introduction that helps others understand who you are."
        }
      />

      <Box className="flex justify-end">
        <Typography
          variant="caption"
          color={remainingCharacters < 50 ? "warning.main" : "text.secondary"}
        >
          {value.length}/{maxLength} characters
        </Typography>
      </Box>
    </Box>
  );
};

export default AboutSection;

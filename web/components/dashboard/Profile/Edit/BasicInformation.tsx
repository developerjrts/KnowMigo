"use client";

import { Box, TextField, Typography, InputAdornment } from "@mui/material";

import AlternateEmailIcon from "@mui/icons-material/AlternateEmail";
import PersonOutlineIcon from "@mui/icons-material/PersonOutlineOutlined";
import WorkOutlineIcon from "@mui/icons-material/WorkOutlineOutlined";

export interface BasicInformationData {
  name: string;
  username: string;
  headline: string;
}

interface BasicInformationProps {
  values: BasicInformationData;
  onChange: (field: keyof BasicInformationData, value: string) => void;
  errors?: Partial<Record<keyof BasicInformationData, string>>;
}

const BasicInformation = ({
  values,
  onChange,
  errors = {},
}: BasicInformationProps) => {
  return (
    <Box className="w-full space-y-5">
      <Box className="space-y-1">
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
          }}
        >
          Basic information
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Let people know who you are.
        </Typography>
      </Box>

      <Box className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Full Name */}
        <TextField
          fullWidth
          label="Full name"
          placeholder="Enter your full name"
          value={values.name}
          onChange={(e) => onChange("name", e.target.value)}
          error={!!errors.name}
          helperText={errors.name || "Your name as displayed on KnowMigo"}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <PersonOutlineIcon color="action" />
                </InputAdornment>
              ),
            },
          }}
        />

        {/* Username */}
        <TextField
          fullWidth
          label="Username"
          placeholder="your_username"
          value={values.username}
          onChange={(e) =>
            onChange(
              "username",
              e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ""),
            )
          }
          error={!!errors.username}
          helperText={errors.username || "Your unique KnowMigo username"}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <AlternateEmailIcon color="action" />
                </InputAdornment>
              ),
            },
          }}
        />

        {/* Headline */}
        <Box className="sm:col-span-2">
          <TextField
            fullWidth
            label="Professional headline"
            placeholder="e.g. Full Stack Developer | AI Enthusiast"
            value={values.headline}
            onChange={(e) => onChange("headline", e.target.value.slice(0, 100))}
            error={!!errors.headline}
            helperText={
              errors.headline || `${values.headline.length}/100 characters`
            }
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <WorkOutlineIcon color="action" />
                  </InputAdornment>
                ),
              },
            }}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default BasicInformation;

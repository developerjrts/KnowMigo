"use client";

import { Box, TextField, Typography, InputAdornment } from "@mui/material";

import AlternateEmailIcon from "@mui/icons-material/AlternateEmail";
import PersonOutlineIcon from "@mui/icons-material/PersonOutlineOutlined";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";

export interface BasicInformationData {
  name: string;
  username: string;
  dateOfBirth: string;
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
  const today = new Date().toISOString().split("T")[0];

  return (
    <Box className="w-full space-y-5">
      <Box className="space-y-1">
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          Basic information
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Let people know who you are.
        </Typography>
      </Box>

      <Box className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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

        <Box className="sm:col-span-2">
          <TextField
            fullWidth
            type="date"
            label="Date of birth"
            value={values.dateOfBirth}
            onChange={(e) => onChange("dateOfBirth", e.target.value)}
            error={!!errors.dateOfBirth}
            helperText={errors.dateOfBirth || "Your date of birth"}
            slotProps={{
              inputLabel: { shrink: true },
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <CalendarMonthIcon color="action" />
                  </InputAdornment>
                ),
              },
              htmlInput: {
                max: today,
              },
            }}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default BasicInformation;

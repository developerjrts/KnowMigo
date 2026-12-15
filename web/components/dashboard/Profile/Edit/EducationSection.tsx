"use client";

import {
  Box,
  TextField,
  Typography,
  MenuItem,
  FormControlLabel,
  Switch,
  InputAdornment,
} from "@mui/material";

import SchoolOutlined from "@mui/icons-material/SchoolOutlined";
import AccountBalanceOutlined from "@mui/icons-material/AccountBalanceOutlined";
import MenuBookOutlined from "@mui/icons-material/MenuBookOutlined";
import CalendarMonthOutlined from "@mui/icons-material/CalendarMonthOutlined";

export interface EducationData {
  college: string;
  degree: string;
  branch: string;
  currentYear: string;
  graduationYear: string;
  currentlyStudying: boolean;
}

interface EducationSectionProps {
  values: EducationData;
  onChange: (field: keyof EducationData, value: string | boolean) => void;
  errors?: Partial<Record<keyof EducationData, string>>;
}

const EducationSection = ({
  values,
  onChange,
  errors = {},
}: EducationSectionProps) => {
  const currentYear = new Date().getFullYear();

  const graduationYears = Array.from(
    { length: 10 },
    (_, index) => currentYear + index,
  );

  return (
    <Box className="w-full space-y-5">
      <Box className="space-y-1">
        <Box className="flex items-center gap-2">
          <SchoolOutlined color="primary" />

          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
            }}
          >
            Education
          </Typography>
        </Box>

        <Typography variant="body2" color="text.secondary">
          Share your academic background with the community.
        </Typography>
      </Box>

      <Box className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* College */}
        <Box className="sm:col-span-2">
          <TextField
            fullWidth
            label="College / University"
            placeholder="Enter your college name"
            value={values.college}
            onChange={(event) => onChange("college", event.target.value)}
            error={!!errors.college}
            helperText={errors.college}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <AccountBalanceOutlined color="action" />
                  </InputAdornment>
                ),
              },
            }}
          />
        </Box>

        {/* Degree */}
        <TextField
          select
          fullWidth
          label="Degree"
          value={values.degree}
          onChange={(event) => onChange("degree", event.target.value)}
          error={!!errors.degree}
          helperText={errors.degree}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SchoolOutlined color="action" />
                </InputAdornment>
              ),
            },
          }}
        >
          {[
            "B.Tech",
            "B.E.",
            "B.Sc.",
            "BCA",
            "BBA",
            "M.Tech",
            "M.E.",
            "M.Sc.",
            "MCA",
            "MBA",
            "Other",
          ].map((degree) => (
            <MenuItem key={degree} value={degree}>
              {degree}
            </MenuItem>
          ))}
        </TextField>

        {/* Branch */}
        <TextField
          fullWidth
          label="Branch / Specialization"
          placeholder="e.g. Computer Science"
          value={values.branch}
          onChange={(event) => onChange("branch", event.target.value)}
          error={!!errors.branch}
          helperText={errors.branch}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <MenuBookOutlined color="action" />
                </InputAdornment>
              ),
            },
          }}
        />

        {/* Current Academic Year */}
        <TextField
          select
          fullWidth
          label="Current academic year"
          value={values.currentYear}
          onChange={(event) => onChange("currentYear", event.target.value)}
          disabled={!values.currentlyStudying}
          error={!!errors.currentYear}
          helperText={errors.currentYear}
        >
          {[
            "First Year",
            "Second Year",
            "Third Year",
            "Fourth Year",
            "Final Year",
            "Graduated",
          ].map((year) => (
            <MenuItem key={year} value={year}>
              {year}
            </MenuItem>
          ))}
        </TextField>

        {/* Graduation Year */}
        <TextField
          select
          fullWidth
          label="Expected graduation year"
          value={values.graduationYear}
          onChange={(event) => onChange("graduationYear", event.target.value)}
          error={!!errors.graduationYear}
          helperText={errors.graduationYear}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <CalendarMonthOutlined color="action" />
                </InputAdornment>
              ),
            },
          }}
        >
          {graduationYears.map((year) => (
            <MenuItem key={year} value={String(year)}>
              {year}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      {/* Currently Studying */}
      <Box className="rounded-xl border border-gray-200 p-3 dark:border-gray-700">
        <FormControlLabel
          control={
            <Switch
              checked={values.currentlyStudying}
              onChange={(event) =>
                onChange("currentlyStudying", event.target.checked)
              }
            />
          }
          label={
            <Box>
              <Typography
                sx={{
                  fontWeight: 600,
                }}
                variant="body2"
              >
                Currently studying
              </Typography>

              <Typography variant="caption" color="text.secondary">
                I'm currently pursuing this degree.
              </Typography>
            </Box>
          }
        />
      </Box>
    </Box>
  );
};

export default EducationSection;

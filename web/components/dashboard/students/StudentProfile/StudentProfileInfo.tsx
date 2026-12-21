"use client";

import React from "react";
import {
  Box,
  Card,
  CardContent,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import {
  GraduationCap,
  MapPin,
  CalendarDays,
  Building2,
  BookOpen,
} from "lucide-react";

interface StudentProfileInfoProps {
  education?: {
    institution?: string;
    currentYear?: string;
    currentlyStudying?: boolean;
    degree?: string;
    department?: string;
    graduationYear?: number | null;
  };
  location?: {
    city?: string;
    state?: string;
    country?: string;
  };
}

const StudentProfileInfo = ({
  education,
  location,
}: StudentProfileInfoProps) => {
  const locationText = [location?.city, location?.state, location?.country]
    .filter(Boolean)
    .join(", ");

  const hasEducation = Boolean(
    education?.institution ||
    education?.degree ||
    education?.department ||
    education?.currentYear ||
    education?.graduationYear,
  );

  const InfoItem = ({
    icon,
    label,
    value,
  }: {
    icon: React.ReactNode;
    label: string;
    value?: string | number;
  }) => {
    if (!value) return null;

    return (
      <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}>
        <Box className="mt-0.5 text-gray-500">{icon}</Box>
        <Box className="min-w-0">
          <Typography variant="caption" color="text.secondary">
            {label}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              fontWeight: 500,
            }}
          >
            {value}
          </Typography>
        </Box>
      </Box>
    );
  };

  if (!hasEducation && !locationText) return null;

  return (
    <Card
      variant="outlined"
      className="rounded-2xl border-gray-200 dark:border-gray-800"
    >
      <CardContent className="p-5 sm:p-6">
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
          }}
          className="mb-4"
        >
          About
        </Typography>

        {hasEducation && (
          <Box>
            <Box
              sx={{ display: "flex", alignItems: "center", gap: 1 }}
              className="mb-4"
            >
              <GraduationCap size={19} />
              <Typography
                sx={{
                  fontWeight: 600,
                }}
              >
                Education
              </Typography>
            </Box>

            <Stack spacing={2.5}>
              <InfoItem
                icon={<Building2 size={18} />}
                label="Institution"
                value={education?.institution}
              />

              <InfoItem
                icon={<BookOpen size={18} />}
                label="Degree"
                value={education?.degree}
              />

              <InfoItem
                icon={<BookOpen size={18} />}
                label="Department"
                value={education?.department}
              />

              <InfoItem
                icon={<CalendarDays size={18} />}
                label="Academic Year"
                value={education?.currentYear}
              />

              <InfoItem
                icon={<CalendarDays size={18} />}
                label="Graduation Year"
                value={education?.graduationYear ?? undefined}
              />

              {education?.currentlyStudying !== undefined && (
                <Typography variant="body2" color="text.secondary">
                  {education.currentlyStudying
                    ? "Currently studying"
                    : "Not currently studying"}
                </Typography>
              )}
            </Stack>
          </Box>
        )}

        {hasEducation && locationText && <Divider className="my-5" />}

        {locationText && (
          <Box>
            <Box
              sx={{ display: "flex", alignItems: "center", gap: 1 }}
              className="mb-3"
            >
              <MapPin size={19} />
              <Typography
                sx={{
                  fontWeight: 600,
                }}
              >
                Location
              </Typography>
            </Box>

            <Typography variant="body2" color="text.secondary">
              {locationText}
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default StudentProfileInfo;

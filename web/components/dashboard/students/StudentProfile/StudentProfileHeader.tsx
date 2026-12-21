"use client";

import React from "react";
import { Avatar, Box, Button, Chip, Stack, Typography } from "@mui/material";
import { ArrowLeft, MapPin, GraduationCap, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";

interface StudentEducation {
  institution?: string;
  currentYear?: string;
  degree?: string;
  department?: string;
  graduationYear?: number | null;
}

interface StudentLocation {
  city?: string;
  state?: string;
  country?: string;
}

interface StudentProfileHeaderProps {
  student: {
    _id: string;
    name: string;
    username: string;
    avatar?: string | null;
    bio?: string;
    education?: StudentEducation;
    location?: StudentLocation;
  };
}

const StudentProfileHeader = ({ student }: StudentProfileHeaderProps) => {
  const router = useRouter();

  const location = [
    student.location?.city,
    student.location?.state,
    student.location?.country,
  ]
    .filter(Boolean)
    .join(", ");

  const education = [student.education?.degree, student.education?.department]
    .filter(Boolean)
    .join(" • ");

  return (
    <Box className="w-full">
      <Button
        startIcon={<ArrowLeft size={18} />}
        onClick={() => router.push("/dashboard/students")}
        className="mb-5 normal-case"
        sx={{ color: "text.secondary" }}
      >
        Back to Students
      </Button>

      <Box className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
        <Box className="h-28 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 sm:h-36" />

        <Box className="px-5 pb-6 sm:px-8">
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2.5}
            sx={{ alignItems: { xs: "flex-start", sm: "flex-end" } }}
            className="-mt-12"
          >
            <Avatar
              src={student.avatar || undefined}
              alt={student.name}
              sx={{
                width: 104,
                height: 104,
                border: "4px solid white",
                bgcolor: "primary.main",
                fontSize: 36,
              }}
            >
              {student.name?.charAt(0)?.toUpperCase() || (
                <UserRound size={36} />
              )}
            </Avatar>

            <Box className="min-w-0 flex-1 sm:pb-2">
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                }}
              >
                {student.name}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                className="mt-0.5"
              >
                @{student.username}
              </Typography>
            </Box>

            <Chip
              label="KnowMigo Student"
              color="primary"
              variant="outlined"
              size="small"
              className="sm:mb-2"
            />
          </Stack>

          {student.bio && (
            <Typography
              variant="body1"
              color="text.secondary"
              className="mt-5 max-w-3xl whitespace-pre-wrap"
            >
              {student.bio}
            </Typography>
          )}

          <Stack
            direction="row"
            spacing={2.5}
            className="mt-5"
            sx={{ flexWrap: "wrap" }}
          >
            {location && (
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <MapPin size={17} className="text-gray-500" />
                <Typography variant="body2" color="text.secondary">
                  {location}
                </Typography>
              </Stack>
            )}

            {education && (
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <GraduationCap size={18} className="text-gray-500" />
                <Typography variant="body2" color="text.secondary">
                  {education}
                </Typography>
              </Stack>
            )}
          </Stack>

          {student.education?.institution && (
            <Typography variant="body2" color="text.secondary" className="mt-2">
              {student.education.institution}
              {student.education.currentYear
                ? ` • ${student.education.currentYear}`
                : ""}
              {student.education.graduationYear
                ? ` • Graduation ${student.education.graduationYear}`
                : ""}
            </Typography>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default StudentProfileHeader;

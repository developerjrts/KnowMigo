"use client";

import { useState } from "react";

import { Avatar, Box, Button, Chip, Stack, Typography } from "@mui/material";

import { ArrowLeft, MapPin, GraduationCap, UserRound } from "lucide-react";

import SwapHorizRoundedIcon from "@mui/icons-material/SwapHorizRounded";

import { useRouter } from "next/navigation";

import ExchangeRequestDialog from "./ExchangeRequestDialog";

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

interface StudentSkill {
  _id: string;
  name: string;
  slug: string;
  icon?: string | null;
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
    skillsOffered: StudentSkill[];
  };
  isOwnProfile: boolean;
}

const StudentProfileHeader = ({
  student,
  isOwnProfile,
}: StudentProfileHeaderProps) => {
  const router = useRouter();

  const [requestDialogOpen, setRequestDialogOpen] = useState(false);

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
    <Box className="w-full min-w-0">
      <Button
        startIcon={<ArrowLeft size={18} />}
        onClick={() => router.push("/dashboard/students")}
        sx={{ mb: 2, textTransform: "none" }}
      >
        Back to Students
      </Button>

      <Box
        sx={{
          overflow: "hidden",
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          bgcolor: "background.paper",
          color: "text.primary",
        }}
      >
        {/* Cover */}
        <Box className="relative h-28 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 sm:h-36">
          <Box className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
        </Box>

        {/* Profile information */}
        <Box className="px-5 pb-6 sm:px-8">
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { xs: "flex-start", sm: "flex-end" },
              gap: 2.5,
            }}
            className="-mt-12"
          >
            <Avatar
              src={student.avatar || undefined}
              alt={student.name}
              sx={{
                width: { xs: 88, sm: 108 },
                height: { xs: 88, sm: 108 },
                border: "4px solid",
                borderColor: "background.paper",
                bgcolor: "primary.main",
                color: "#fff",
                fontSize: 36,
                flexShrink: 0,
              }}
            >
              {student.name?.charAt(0)?.toUpperCase() || (
                <UserRound size={36} />
              )}
            </Avatar>

            <Box className="min-w-0 flex-1 pb-1">
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 800,
                  color: "text.primary",
                  overflowWrap: "anywhere",
                }}
              >
                {student.name}
              </Typography>

              <Typography
                variant="body2"
                sx={{ color: "text.secondary", mt: 0.5 }}
              >
                @{student.username}
              </Typography>
            </Box>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1.5}
              sx={{
                alignItems: { xs: "flex-start", sm: "center" },
                mb: { xs: 0, sm: 1 },
              }}
            >
              <Chip
                label="KnowMigo Student"
                color="primary"
                variant="outlined"
                size="small"
              />

              {!isOwnProfile && (
                <Button
                  variant="contained"
                  startIcon={<SwapHorizRoundedIcon />}
                  onClick={() => setRequestDialogOpen(true)}
                  disabled={!student.skillsOffered?.length}
                  sx={{
                    borderRadius: 2,
                    textTransform: "none",
                    whiteSpace: "nowrap",
                  }}
                >
                  Request Exchange
                </Button>
              )}
            </Stack>
          </Box>

          {student.bio && (
            <Typography
              variant="body1"
              sx={{
                mt: 3,
                color: "text.secondary",
                maxWidth: 850,
                whiteSpace: "pre-wrap",
                overflowWrap: "anywhere",
              }}
            >
              {student.bio}
            </Typography>
          )}

          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: 2.5,
              mt: 3,
              flexWrap: "wrap",
            }}
          >
            {location && (
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <MapPin size={17} />

                <Typography variant="body2" color="text.secondary">
                  {location}
                </Typography>
              </Stack>
            )}

            {education && (
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <GraduationCap size={18} />

                <Typography variant="body2" color="text.secondary">
                  {education}
                </Typography>
              </Stack>
            )}
          </Box>

          {student.education?.institution && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 2, overflowWrap: "anywhere" }}
            >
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

      <ExchangeRequestDialog
        open={requestDialogOpen}
        recipientId={student._id}
        recipientName={student.name}
        recipientSkills={student.skillsOffered ?? []}
        onClose={() => setRequestDialogOpen(false)}
      />
    </Box>
  );
};

export default StudentProfileHeader;

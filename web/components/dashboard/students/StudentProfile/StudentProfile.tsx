"use client";

import { Box, Grid } from "@mui/material";

import StudentProfileHeader from "./StudentProfileHeader";
import StudentProfileInfo from "./StudentProfileInfo";
import StudentSkillsSection from "./StudentSkillsSection";
import StudentStats from "./StudentStats";

interface StudentSkill {
  _id: string;
  name: string;
  slug: string;
  icon?: string | null;
}

interface StudentProfileData {
  _id: string;
  name: string;
  username: string;
  avatar: string | null;
  bio?: string;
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
  skillsOffered: StudentSkill[];
  skillsWanted: StudentSkill[];
  stats?: {
    sessionCompleted: number;
    sessionTaught: number;
    sessionLearned: number;
    ratingAverage: number;
    ratingCount: number;
  };
}

interface StudentProfileProps {
  student: StudentProfileData;
  isOwnProfile?: boolean;
}

const StudentProfile = ({
  student,
  isOwnProfile = false,
}: StudentProfileProps) => {
  return (
    <Box className="mx-auto w-full max-w-[1500px] min-w-0 space-y-6">
      <StudentProfileHeader student={student} isOwnProfile={isOwnProfile} />

      <Grid
        container
        spacing={3}
        sx={{
          alignItems: "flex-start",
        }}
      >
        <Grid size={{ xs: 12, lg: 8 }} sx={{ minWidth: 0 }}>
          <Box className="flex min-w-0 flex-col gap-6">
            <StudentProfileInfo
              education={student.education}
              location={student.location}
            />

            <StudentSkillsSection
              skillsOffered={student.skillsOffered ?? []}
              skillsWanted={student.skillsWanted ?? []}
            />
          </Box>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }} sx={{ minWidth: 0 }}>
          <StudentStats stats={student.stats} />
        </Grid>
      </Grid>
    </Box>
  );
};

export default StudentProfile;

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
}

const StudentProfile = ({ student }: StudentProfileProps) => {
  return (
    <Box className="w-full space-y-6">
      <StudentProfileHeader student={student} />

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Box className="space-y-6">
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

        <Grid size={{ xs: 12, md: 4 }}>
          <StudentStats stats={student.stats} />
        </Grid>
      </Grid>
    </Box>
  );
};

export default StudentProfile;

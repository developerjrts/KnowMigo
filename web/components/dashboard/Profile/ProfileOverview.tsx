"use client";

import { User } from "@/types/user.type";
import { Box, Stack } from "@mui/material";

import ProfileCard from "./ProfileCard";
import ProfileCompletionCard from "./ProfileCompletionCard";
import ProfileStatsCard from "./ProfileStatsCard";
import EducationCard from "./EducationCard";
import SkillsCard from "./SkillsCard";
import LocationCard from "./LocationCard";
import SocialLinksCard from "./SocialLinksCard";
import AccountDetailsCard from "./AccountDetailsCard";
import AboutCard from "./About";

interface Props {
  user: User;
}

const ProfileOverview = ({ user }: Props) => {
  return (
    <Stack spacing={3}>
      <ProfileCard user={user} />

      <ProfileCompletionCard user={user} />

      <ProfileStatsCard stats={user.stats} />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(2, minmax(0, 1fr))",
          },
          gap: 3,
          alignItems: "start",
        }}
      >
        <AboutCard user={user} />
        <EducationCard education={user.education} />
        <SkillsCard user={user} />
        <LocationCard location={user.location} />
        <SocialLinksCard socialLinks={user.socialLinks} />
        <AccountDetailsCard user={user} />
      </Box>
    </Stack>
  );
};

export default ProfileOverview;

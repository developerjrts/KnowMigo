"use client";

import { Box, Typography } from "@mui/material";
import ProfileCard from "./ProfileCard";
import { useUser } from "@/context/user.context";

const Profile = () => {
  const { user } = useUser();

  return (
    <Box className="flex flex-col gap-2">
      <ProfileCard user={user} />
    </Box>
  );
};

export default Profile;

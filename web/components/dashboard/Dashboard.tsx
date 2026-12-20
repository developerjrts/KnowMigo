"use client";

import { useRouter } from "next/navigation";
import { useUser } from "@/context/user.context";

import { Box, Button, Card, CardContent, Typography } from "@mui/material";

import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import LightbulbRoundedIcon from "@mui/icons-material/LightbulbRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import ExploreRoundedIcon from "@mui/icons-material/ExploreRounded";

import Welcome from "./Welcome";

const Dashboard = () => {
  const router = useRouter();
  const { user } = useUser();

  if (!user) return null;

  const offeredCount = user.skillsOffered?.length ?? 0;
  const wantedCount = user.skillsWanted?.length ?? 0;
  const totalSkills = offeredCount + wantedCount;

  const summaryCards = [
    {
      title: "Skills You're Offering",
      count: offeredCount,
      description: "Skills you can teach to others",
      icon: SchoolRoundedIcon,
      color: "#2563EB",
      background: "#EFF6FF",
    },
    {
      title: "Skills You Want to Learn",
      count: wantedCount,
      description: "Skills you want to improve",
      icon: LightbulbRoundedIcon,
      color: "#D97706",
      background: "#FFFBEB",
    },
  ];

  return (
    <Box className="flex w-full flex-col gap-6">
      <Welcome />

      {/* Skill Summary */}
      <Box>
        <Box className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 750, color: "#123B70" }}>
              Your Learning Overview
            </Typography>

            <Typography variant="body2" sx={{ color: "#64748B", mt: 0.5 }}>
              A snapshot of your skill exchange profile.
            </Typography>
          </Box>

          <Button
            endIcon={<ArrowForwardRoundedIcon />}
            onClick={() => router.push("/dashboard/my-skills")}
            sx={{
              textTransform: "none",
              fontWeight: 600,
              color: "#2563EB",
            }}
          >
            Manage skills
          </Button>
        </Box>

        <Box className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {summaryCards.map((item) => {
            const Icon = item.icon;

            return (
              <Card
                key={item.title}
                elevation={0}
                sx={{
                  border: "1px solid #E2E8F0",
                  borderRadius: 3,
                  backgroundColor: "#FFFFFF",
                }}
              >
                <CardContent sx={{ p: 3, "&:last-child": { pb: 3 } }}>
                  <Box className="flex items-start justify-between">
                    <Box>
                      <Typography
                        sx={{
                          fontSize: 14,
                          fontWeight: 600,
                          color: "#64748B",
                        }}
                      >
                        {item.title}
                      </Typography>

                      <Typography
                        sx={{
                          fontSize: 34,
                          fontWeight: 750,
                          color: "#123B70",
                          mt: 1,
                          lineHeight: 1.2,
                        }}
                      >
                        {item.count}
                      </Typography>

                      <Typography
                        sx={{
                          fontSize: 13,
                          color: "#94A3B8",
                          mt: 1,
                        }}
                      >
                        {item.description}
                      </Typography>
                    </Box>

                    <Box
                      className="flex items-center justify-center rounded-2xl"
                      sx={{
                        width: 48,
                        height: 48,
                        backgroundColor: item.background,
                        color: item.color,
                      }}
                    >
                      <Icon />
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            );
          })}
        </Box>
      </Box>

      {/* Skill Setup */}
      <Card
        elevation={0}
        sx={{
          border: "1px solid #E2E8F0",
          borderRadius: 3,
          backgroundColor: "#FFFFFF",
        }}
      >
        <CardContent sx={{ p: 3, "&:last-child": { pb: 3 } }}>
          <Box className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Box>
              <Typography
                variant="h6"
                sx={{ fontWeight: 700, color: "#123B70" }}
              >
                {totalSkills === 0
                  ? "Start building your skill profile"
                  : "Keep growing your skill profile"}
              </Typography>

              <Typography
                variant="body2"
                sx={{ color: "#64748B", mt: 1, maxWidth: 520 }}
              >
                {totalSkills === 0
                  ? "Add skills you can teach and skills you want to learn to get started with KnowMigo."
                  : `You currently have ${totalSkills} skill entries in your profile. Add more skills to make your learning interests clearer.`}
              </Typography>
            </Box>

            <Box className="flex flex-wrap gap-2">
              <Button
                variant="contained"
                startIcon={<AddRoundedIcon />}
                onClick={() => router.push("/dashboard/my-skills")}
                sx={{
                  textTransform: "none",
                  borderRadius: 2,
                  backgroundColor: "#2563EB",
                  boxShadow: "none",
                }}
              >
                Manage Skills
              </Button>

              <Button
                variant="outlined"
                startIcon={<ExploreRoundedIcon />}
                onClick={() => router.push("/dashboard/skills")}
                sx={{
                  textTransform: "none",
                  borderRadius: 2,
                  borderColor: "#BFDBFE",
                  color: "#123B70",
                }}
              >
                Explore Skills
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Dashboard;

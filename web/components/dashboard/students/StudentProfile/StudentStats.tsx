"use client";

import { Box, Card, CardContent, Stack, Typography } from "@mui/material";
import { BookOpen, GraduationCap, Star, Trophy, Users } from "lucide-react";

interface StudentStatsProps {
  stats?: {
    sessionCompleted?: number;
    sessionTaught?: number;
    sessionLearned?: number;
    ratingAverage?: number;
    ratingCount?: number;
  };
}

const StudentStats = ({ stats }: StudentStatsProps) => {
  const statItems = [
    {
      label: "Sessions Completed",
      value: stats?.sessionCompleted ?? 0,
      icon: <Trophy size={21} />,
    },
    {
      label: "Sessions Taught",
      value: stats?.sessionTaught ?? 0,
      icon: <GraduationCap size={21} />,
    },
    {
      label: "Sessions Learned",
      value: stats?.sessionLearned ?? 0,
      icon: <BookOpen size={21} />,
    },
    {
      label: "Average Rating",
      value:
        stats?.ratingCount && stats.ratingCount > 0
          ? `${(stats.ratingAverage ?? 0).toFixed(1)} / 5`
          : "Not rated",
      icon: <Star size={21} />,
    },
    {
      label: "Total Reviews",
      value: stats?.ratingCount ?? 0,
      icon: <Users size={21} />,
    },
  ];

  return (
    <Box className="w-full min-w-0">
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
        Learning Activity
      </Typography>

      <Box className="grid w-full grid-cols-2 gap-3">
        {statItems.map((item, index) => (
          <Card
            key={item.label}
            variant="outlined"
            sx={{
              minWidth: 0,
              borderRadius: 3,
              borderColor: "divider",
              bgcolor: "background.paper",
              gridColumn: index === statItems.length - 1 ? "1 / -1" : "auto",
            }}
          >
            <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
              <Stack spacing={1.5}>
                <Box sx={{ color: "primary.main" }}>{item.icon}</Box>

                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 800,
                    overflowWrap: "anywhere",
                  }}
                >
                  {item.value}
                </Typography>

                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{
                    lineHeight: 1.4,
                    overflowWrap: "anywhere",
                  }}
                >
                  {item.label}
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default StudentStats;

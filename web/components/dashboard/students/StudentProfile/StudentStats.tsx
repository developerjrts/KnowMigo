"use client";

import React from "react";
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
    <Box>
      <Typography
        variant="h6"
        sx={{
          fontWeight: 700,
        }}
        className="mb-4"
      >
        Learning Activity
      </Typography>

      <Box className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {statItems.map((item) => (
          <Card
            key={item.label}
            variant="outlined"
            className="rounded-2xl border-gray-200 dark:border-gray-800"
          >
            <CardContent className="p-4">
              <Stack spacing={2}>
                <Box className="text-primary">{item.icon}</Box>

                <Box>
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 700,
                    }}
                  >
                    {item.value}
                  </Typography>

                  <Typography
                    variant="caption"
                    color="text.secondary"
                    className="mt-1 block"
                  >
                    {item.label}
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default StudentStats;

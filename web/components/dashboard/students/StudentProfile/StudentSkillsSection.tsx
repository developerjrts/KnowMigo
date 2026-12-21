"use client";

import React from "react";
import { Box, Card, CardContent, Chip, Stack, Typography } from "@mui/material";
import { BookOpen, GraduationCap, Sparkles } from "lucide-react";

interface StudentSkill {
  _id: string;
  name: string;
  slug: string;
  icon?: string | null;
}

interface StudentSkillsSectionProps {
  skillsOffered?: StudentSkill[];
  skillsWanted?: StudentSkill[];
}

const StudentSkillsSection = ({
  skillsOffered = [],
  skillsWanted = [],
}: StudentSkillsSectionProps) => {
  const SkillGroup = ({
    title,
    description,
    skills,
    icon,
    emptyMessage,
  }: {
    title: string;
    description: string;
    skills: StudentSkill[];
    icon: React.ReactNode;
    emptyMessage: string;
  }) => (
    <Card
      variant="outlined"
      className="h-full rounded-2xl border-gray-200 dark:border-gray-800"
    >
      <CardContent className="p-5 sm:p-6">
        <Stack
          direction="row"
          spacing={1.5}
          sx={{ alignItems: "center" }}
          className="mb-2"
        >
          <Box className="text-primary">{icon}</Box>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
            }}
          >
            {title}
          </Typography>
        </Stack>

        <Typography variant="body2" color="text.secondary" className="mb-5">
          {description}
        </Typography>

        {skills.length > 0 ? (
          <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1 }}>
            {skills.map((skill) => (
              <Chip
                key={skill._id}
                label={skill.name}
                variant="outlined"
                color="primary"
                size="medium"
              />
            ))}
          </Stack>
        ) : (
          <Box className="rounded-xl bg-gray-50 p-4 dark:bg-gray-800/50">
            <Typography variant="body2" color="text.secondary">
              {emptyMessage}
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );

  return (
    <Box>
      <Stack
        direction="row"
        spacing={1}
        sx={{ alignItems: "center" }}
        className="mb-4"
      >
        <Sparkles size={20} />
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
          }}
        >
          Skills & Interests
        </Typography>
      </Stack>

      <Box className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <SkillGroup
          title="Skills They Teach"
          description="Knowledge and skills this student can share."
          skills={skillsOffered}
          icon={<GraduationCap size={21} />}
          emptyMessage="This student hasn't added any offered skills yet."
        />

        <SkillGroup
          title="Skills They Want to Learn"
          description="Topics this student is interested in learning."
          skills={skillsWanted}
          icon={<BookOpen size={21} />}
          emptyMessage="This student hasn't added any learning interests yet."
        />
      </Box>
    </Box>
  );
};

export default StudentSkillsSection;

"use client";

import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  Typography,
} from "@mui/material";

import * as LucideIcons from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type { SkillOption } from "@/services/skills/getApprovedSkills.service";

interface SkillCardProps {
  skill: SkillOption;
  onClick: (skill: SkillOption) => void;
}

const icons = LucideIcons as unknown as Record<string, LucideIcon>;

const getSkillIcon = (iconName: string | null): LucideIcon => {
  if (!iconName) return LucideIcons.BookOpen;

  const componentName = iconName
    .split(/[-_\s]+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

  return icons[componentName] || LucideIcons.BookOpen;
};

const SkillCard = ({ skill, onClick }: SkillCardProps) => {
  const Icon = getSkillIcon(skill.icon);

  return (
    <Card
      variant="outlined"
      className="h-full"
      sx={{
        borderRadius: 3,
        transition: "all 0.2s ease",
        "&:hover": {
          borderColor: "primary.main",
          transform: "translateY(-3px)",
          boxShadow: 2,
        },
      }}
    >
      <CardActionArea
        onClick={() => onClick(skill)}
        className="h-full"
        sx={{ height: "100%" }}
      >
        <CardContent className="flex h-full flex-col gap-4 p-5">
          <Box
            className="flex items-center justify-center"
            sx={{
              width: 48,
              height: 48,
              borderRadius: 2,
              bgcolor: "action.hover",
              color: "primary.main",
            }}
          >
            <Icon size={24} />
          </Box>

          <Box className="flex flex-col gap-2">
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
              }}
            >
              {skill.name}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
                minHeight: "40px",
              }}
            >
              {skill.description}
            </Typography>
          </Box>

          <Box className="flex flex-wrap gap-2">
            <Chip
              label={skill.categoryName}
              size="small"
              color="primary"
              variant="outlined"
            />

            {skill.subCategory?.name && (
              <Chip
                label={skill.subCategory.name}
                size="small"
                variant="outlined"
              />
            )}
          </Box>

          {skill.tags?.length > 0 && (
            <Box className="flex flex-wrap gap-1">
              {skill.tags.slice(0, 3).map((tag) => (
                <Typography
                  key={tag}
                  variant="caption"
                  color="text.secondary"
                  className="rounded-md px-2 py-1"
                  sx={{ bgcolor: "action.hover" }}
                >
                  #{tag}
                </Typography>
              ))}
            </Box>
          )}
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default SkillCard;

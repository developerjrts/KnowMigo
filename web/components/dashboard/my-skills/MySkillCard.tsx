"use client";

import {
  Box,
  Card,
  CardContent,
  Chip,
  IconButton,
  Tooltip,
  Typography,
} from "@mui/material";

import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";

import * as LucideIcons from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type { MySkill } from "@/services/user/mySkills.service";

interface MySkillCardProps {
  skill: MySkill;
  onRemove: (skill: MySkill) => void;
  removing?: boolean;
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

const MySkillCard = ({
  skill,
  onRemove,
  removing = false,
}: MySkillCardProps) => {
  const Icon = getSkillIcon(skill.icon);

  return (
    <Card
      variant="outlined"
      sx={{
        height: "100%",
        borderRadius: 3,
        transition: "all 0.2s ease",
        "&:hover": {
          borderColor: "primary.main",
          boxShadow: 2,
        },
      }}
    >
      <CardContent className="flex items-start gap-3 p-4">
        <Box
          className="flex shrink-0 items-center justify-center rounded-xl"
          sx={{
            width: 46,
            height: 46,
            bgcolor: "action.hover",
            color: "primary.main",
          }}
        >
          <Icon size={23} />
        </Box>

        <Box className="min-w-0 flex-1">
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 700,
            }}
            className="break-words"
          >
            {skill.name}
          </Typography>

          <Typography variant="body2" color="text.secondary" className="mt-1">
            {skill.category?.name || "Uncategorized"}
          </Typography>

          {skill.subCategory?.name && (
            <Chip
              label={skill.subCategory.name}
              size="small"
              variant="outlined"
              sx={{
                mt: 1,
                borderRadius: 1.5,
              }}
            />
          )}
        </Box>

        <Tooltip title="Remove skill">
          <span>
            <IconButton
              size="small"
              color="error"
              disabled={removing}
              onClick={() => onRemove(skill)}
              aria-label={`Remove ${skill.name}`}
            >
              <DeleteOutlineRoundedIcon fontSize="small" />
            </IconButton>
          </span>
        </Tooltip>
      </CardContent>
    </Card>
  );
};

export default MySkillCard;

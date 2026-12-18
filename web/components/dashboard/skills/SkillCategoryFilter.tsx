"use client";

import { Box, Chip, Typography } from "@mui/material";

import type { SkillCategoryOption } from "@/services/skills/getSkillCategories.service";

interface SkillCategoryFilterProps {
  categories: SkillCategoryOption[];
  selectedCategory: string;
  onCategoryChange: (categoryId: string) => void;
}

const SkillCategoryFilter = ({
  categories,
  selectedCategory,
  onCategoryChange,
}: SkillCategoryFilterProps) => {
  return (
    <Box className="flex flex-col gap-3">
      <Typography
        variant="subtitle1"
        sx={{
          fontWeight: 700,
        }}
      >
        Browse Categories
      </Typography>

      <Box className="flex flex-wrap gap-2">
        <Chip
          label="All Skills"
          clickable
          color={!selectedCategory ? "primary" : "default"}
          variant={!selectedCategory ? "filled" : "outlined"}
          onClick={() => onCategoryChange("")}
        />

        {categories.map((category) => {
          const isSelected = selectedCategory === category._id;

          return (
            <Chip
              key={category._id}
              label={category.name}
              clickable
              color={isSelected ? "primary" : "default"}
              variant={isSelected ? "filled" : "outlined"}
              onClick={() => onCategoryChange(category._id)}
            />
          );
        })}
      </Box>
    </Box>
  );
};

export default SkillCategoryFilter;

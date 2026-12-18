"use client";

import { Box, InputAdornment, TextField, Typography } from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";

interface ExploreSkillsHeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
}

const ExploreSkillsHeader = ({
  search,
  onSearchChange,
}: ExploreSkillsHeaderProps) => {
  return (
    <Box className="flex flex-col gap-5">
      <Box>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
          }}
        >
          Explore Skills
        </Typography>

        <Typography variant="body1" color="text.secondary" className="mt-2">
          Discover skills, share what you know, and learn something new.
        </Typography>
      </Box>

      <TextField
        fullWidth
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search skills, technologies, or topics..."
        aria-label="Search skills"
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchRoundedIcon />
              </InputAdornment>
            ),
          },
        }}
        sx={{
          maxWidth: 650,
          "& .MuiOutlinedInput-root": {
            borderRadius: 3,
            backgroundColor: "background.paper",
          },
        }}
      />
    </Box>
  );
};

export default ExploreSkillsHeader;

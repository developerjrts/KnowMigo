"use client";

import { InputAdornment, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

interface StudentSearchProps {
  search: string;
  onSearchChange: (value: string) => void;
}

const StudentSearch = ({ search, onSearchChange }: StudentSearchProps) => {
  return (
    <TextField
      fullWidth
      size="small"
      placeholder="Search students by name or username..."
      value={search}
      onChange={(event) => onSearchChange(event.target.value)}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        },
      }}
    />
  );
};

export default StudentSearch;

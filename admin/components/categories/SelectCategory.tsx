"use client";

import React from "react";
import { FormControl, Select, MenuItem, InputLabel } from "@mui/material";
import type { SelectChangeEvent } from "@mui/material/Select";

import { useCategories } from "../../context/category.context";

interface SelectCategoryProps {
  category?: string;
  setCategory?: React.Dispatch<React.SetStateAction<string>>;
}

const SelectCategory = ({
  category = "",
  setCategory,
}: SelectCategoryProps) => {
  const { categories } = useCategories();

  const handleChange = (event: SelectChangeEvent<string>) => {
    const value = event.target.value;

    setCategory?.(value);
  };

  return (
    <FormControl fullWidth>
      <InputLabel id="category-select-label">Category</InputLabel>

      <Select
        labelId="category-select-label"
        id="category-select"
        value={category}
        label="Category"
        onChange={handleChange}
      >
        {categories.map((category) => (
          <MenuItem key={category._id} value={category._id}>
            {category.name}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default SelectCategory;

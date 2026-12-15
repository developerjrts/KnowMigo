"use client";

import React from "react";
import { FormControl, Select, MenuItem, InputLabel } from "@mui/material";
import type { SelectChangeEvent } from "@mui/material/Select";

import { useCategories } from "../../context/category.context";

interface SelectSubCategoryProps {
  subCategory?: string;
  setSubCategory?: React.Dispatch<React.SetStateAction<string>>;
}

const SelectSubCategory = ({
  subCategory = "",
  setSubCategory,
}: SelectSubCategoryProps) => {
  const { subCategories } = useCategories();

  const handleChange = (event: SelectChangeEvent<string>) => {
    const value = event.target.value;

    setSubCategory?.(value);
  };

  return (
    <FormControl fullWidth>
      <InputLabel id="subcategory-select-label">Sub-Category</InputLabel>

      <Select
        labelId="subcategory-select-label"
        id="subcategory-select"
        value={subCategory}
        label="Sub-Category"
        onChange={handleChange}
      >
        {subCategories.map((subCategory) => (
          <MenuItem key={subCategory._id} value={subCategory._id}>
            {subCategory.name}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default SelectSubCategory;

import React from "react";
import { FormControl, Select, MenuItem, InputLabel } from "@mui/material";
import { useCategories } from "../../context/category.context";
import type { SelectChangeEvent } from "@mui/material/Select";
import toast from "react-hot-toast";

interface props {
  subCategory?: string | undefined;
  setSubCategory?: React.Dispatch<React.SetStateAction<string>>;
}

const SelectSubCategory = ({ subCategory, setSubCategory }: props) => {
  const { subCategories } = useCategories();

  const handleChange = (event: SelectChangeEvent) => {
    setSubCategory(event.target.value as string);
    toast.success(event.target.value);
  };

  return (
    <FormControl fullWidth>
      <FormControl fullWidth>
        <InputLabel id="demo-simple-select-label">Sub-Category</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={subCategory}
          label="Sub-Category"
          onChange={handleChange}
        >
          {subCategories.map((category, i) => (
            <MenuItem key={i} value={category._id}>
              {category.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </FormControl>
  );
};

export default SelectSubCategory;

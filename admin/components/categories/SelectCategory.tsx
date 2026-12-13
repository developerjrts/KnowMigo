import React from "react";
import { FormControl, Select, MenuItem, InputLabel } from "@mui/material";
import { useCategories } from "../../context/category.context";
import type { SelectChangeEvent } from "@mui/material/Select";
import toast from "react-hot-toast";

interface props {
  category?: string | undefined;
  setCategory?: React.Dispatch<React.SetStateAction<string>>;
}

const SelectCategory = ({ category, setCategory }: props) => {
  const { categories } = useCategories();

  const handleChange = (event: SelectChangeEvent) => {
    setCategory(event.target.value as string);
    toast.success(event.target.value);
  };

  return (
    <FormControl fullWidth>
      <FormControl fullWidth>
        <InputLabel id="demo-simple-select-label">Category</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={category}
          label="Category"
          onChange={handleChange}
        >
          {categories.map((category, i) => (
            <MenuItem key={i} value={category._id}>
              {category.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </FormControl>
  );
};

export default SelectCategory;

import React from "react";
import { Menu, MenuItem } from "@mui/material";

interface props {
  anchorEl: HTMLElement | null;
  open: boolean;
  onClose: () => void;
  newCategory: React.Dispatch<React.SetStateAction<boolean>>;
  newSubCategory: React.Dispatch<React.SetStateAction<boolean>>;
}

const CategoryMenu = ({
  anchorEl,
  open,
  onClose,
  newCategory,
  newSubCategory,
}: props) => {
  return (
    <Menu anchorEl={anchorEl} open={open} onClose={onClose}>
      <MenuItem onClick={() => newCategory(true)}>Category</MenuItem>
      <MenuItem onClick={() => newSubCategory(true)}>Subcategory</MenuItem>
    </Menu>
  );
};

export default CategoryMenu;

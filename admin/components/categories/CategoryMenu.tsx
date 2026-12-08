import React from "react";
import { Menu, MenuItem } from "@mui/material";

interface props {
  anchorEl: HTMLElement | null;
  open: boolean;
  onClose: () => void;
  onSelectCategory: () => void;
}

const CategoryMenu = ({
  anchorEl,
  open,
  onClose,
  onSelectCategory,
}: props) => {
  return (
    <Menu anchorEl={anchorEl} open={open} onClose={onClose}>
      <MenuItem onClick={onSelectCategory}>Category</MenuItem>
      <MenuItem onClick={onClose}>Subcategory</MenuItem>
    </Menu>
  );
};

export default CategoryMenu;

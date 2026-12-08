"use client";
import getCategories from "@/service/category/get.category";
import { Box, Button, CircularProgress } from "@mui/material";
import React, { useEffect, useState } from "react";
import CategoryIcon from "@mui/icons-material/Category";
import { Category } from "@/types/category.type";
import Heading from "../common/Heading";
import CategoryMenu from "./CategoryMenu";

interface props {
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Header = ({ setOpen }: props) => {
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  useEffect(() => {
    getCategories({ setLoading })
      .then((data) => {
        if (data) {
          setCategories(data);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <Box className="flex flex-col gap-4">
      <Box className="flex justify-between items-center p-4">
        <Box className="w-[60%] flex flex-col gap-2">
          <Heading text="Category Management" />
          <p className="text-xl">
            Organize skill categories and subcategories to make skill discovery
            easier for students.
          </p>
        </Box>
        <Box className="flex items-center gap-4">
          <Button
            variant="outlined"
            color="primary"
            className="border-gray-200 border"
            sx={{
              backgroundColor: "white",
            }}
          >
            Manage Display Order
          </Button>
          <Button onClick={handleClick} variant="contained" color="primary">
            + New Category
          </Button>
          <CategoryMenu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            onSelectCategory={() => {
              handleClose();
              setOpen(true);
            }}
          />
        </Box>
      </Box>
      <Box className="flex justify-between items-center">
        <Box className="rounded-lg p-6 bg-white border-gray-200 border shadow-md w-fit">
          <h1 className="text-lg text-[#333] flex items-center gap-2">
            Total Categories{" "}
            <CategoryIcon
              className="text-blue-500 bg-blue-500/20 rounded-md p-2"
              sx={{
                fontSize: "2.5rem",
              }}
            />
          </h1>
          <h1 className="text-4xl text-[#333] font-bold">
            {loading ? <CircularProgress /> : categories.length}
          </h1>
        </Box>
      </Box>
    </Box>
  );
};

export default Header;

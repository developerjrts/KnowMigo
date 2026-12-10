"use client";
import {
  Box,
  Dialog,
  IconButton,
  TextField,
  Switch,
  Divider,
  Button,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import React, { useState } from "react";
import IconPicker from "./IconPicker";
import createCategory from "@/service/category/create.category";

interface props {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const NewSubCategory = ({ open, setOpen }: props) => {
  const [loading, setLoading] = useState(false);
  const [categoryName, setCategoryName] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [icon, setIcon] = useState<string>("");
  const [slug, setSlug] = useState<string>("");
  const [status, setStatus] = useState<boolean>(true);

  const handleCategoryNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    setCategoryName(name);
    const generatedSlug = name.toLowerCase().trim().replace(/\s+/g, "-");

    setSlug(generatedSlug);
  };

  const handleIconChange = (icon: string) => {
    setIcon(icon);
  };

  return (
    <Dialog open={open}>
      <Box className="w-[500px]">
        <Box className="p-4 border-gray-400 flex justify-between items-center border-b">
          <Box>
            <h2 className="text-2xl font-bold">Add New Sub-Category</h2>
            <p>Enter the details for the new sub-category.</p>
          </Box>
          <IconButton onClick={() => setOpen(false)}>
            <CloseIcon className="cursor-pointer" />
          </IconButton>
        </Box>
        <Box className="flex flex-col gap-4 p-10">
          <TextField
            label="Sub-Category Name"
            variant="outlined"
            fullWidth
            autoFocus
            value={categoryName}
            onChange={handleCategoryNameChange}
          />
          <TextField
            label="Sub-Category Description"
            variant="outlined"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            fullWidth
            rows={4}
          />
          <IconPicker value={icon} onChange={handleIconChange} />
          <Box className="flex flex-row justify-between items-center gap-4">
            <Box className="flex flex-col">
              <h1 className="font-bold">Status</h1>
              <p>Active categories are visible to students</p>
            </Box>
            <Switch
              defaultChecked={status}
              onChange={(e) => setStatus(e.target.checked)}
            />
          </Box>
          <Divider orientation="horizontal" />
          <Button
            // onClick={() =>
            //   createSubCategory({
            //     name: categoryName,
            //     description,
            //     icon,
            //     slug,
            //     status,
            //     setLoading,
            //     setOpen,
            //   })
            // }
            disabled={loading}
            variant="contained"
          >
            {loading ? "Adding..." : "Add Sub-Category"}
          </Button>
        </Box>
      </Box>
    </Dialog>
  );
};

export default NewSubCategory;

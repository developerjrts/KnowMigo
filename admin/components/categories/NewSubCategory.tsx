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
import SelectCategory from "./SelectCategory";
import createSubCategory from "@/service/category/create.subcategory";

interface props {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const NewSubCategory = ({ open, setOpen }: props) => {
  const [loading, setLoading] = useState(false);
  const [categoryName, setCategoryName] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [category, setCategory] = useState<string>("");
  const [icon, setIcon] = useState<string>("");
  const [slug, setSlug] = useState<string>("");
  const [status, setStatus] = useState<boolean>(true);

  const handleCategoryNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;

    setCategoryName(name);
    setSlug(name.toLowerCase().trim().replace(/\s+/g, "-"));
  };

  const handleIconChange = (icon: string) => {
    setIcon(icon);
  };

  return (
    <Dialog
      open={open}
      onClose={() => setOpen(false)}
      slotProps={{
        paper: {
          sx: {
            width: "500px",
            maxWidth: "95vw",
            maxHeight: "90vh",
            overflow: "hidden",
            borderRadius: 2,
          },
        },
      }}
    >
      <Box className="relative flex flex-col max-h-[90vh]">
        <Box
          className="flex justify-between items-center p-4 border-b border-gray-300 bg-white"
          sx={{
            position: "sticky",
            top: 0,
            zIndex: 10,
            flexShrink: 0,
          }}
        >
          <Box>
            <h2 className="text-2xl font-bold">Add New Sub-Category</h2>
            <p className="text-sm text-gray-500">
              Enter the details for the new sub-category.
            </p>
          </Box>

          <IconButton onClick={() => setOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Box>

        {/* Scrollable Form Content */}
        <Box className="flex flex-col gap-4 p-6 overflow-y-auto">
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
            multiline
            rows={4}
          />

          <SelectCategory category={category} setCategory={setCategory} />

          <IconPicker value={icon} onChange={handleIconChange} />

          <Box className="flex flex-row justify-between items-center gap-4">
            <Box className="flex flex-col">
              <h1 className="font-bold">Status</h1>
              <p className="text-sm text-gray-500">
                Active categories are visible to students
              </p>
            </Box>

            <Switch
              checked={status}
              onChange={(e) => setStatus(e.target.checked)}
            />
          </Box>

          <Divider />

          <Button
            onClick={() =>
              createSubCategory({
                name: categoryName,
                description,
                icon,
                category,
                slug,
                status,
                setLoading,
                setOpen,
              })
            }
            disabled={loading}
            variant="contained"
            fullWidth
          >
            {loading ? "Adding..." : "Add Sub-Category"}
          </Button>
        </Box>
      </Box>
    </Dialog>
  );
};

export default NewSubCategory;

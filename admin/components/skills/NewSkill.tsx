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
import createSkill from "@/service/skills/create.skills";
import SkillIconPicker from "./IconPicker";
import SelectCategory from "../categories/SelectCategory";
import SelectSubCategory from "../categories/SelectSubCategory";

interface props {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const NewSkill = ({ open, setOpen }: props) => {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [category, setCategory] = useState<string>("");
  const [subCategory, setSubCategory] = useState<string>("");
  const [icon, setIcon] = useState<string>("");
  const [slug, setSlug] = useState<string>("");
  const [status, setStatus] = useState<boolean>(true);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    setName(name);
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
            <h2 className="text-2xl font-bold">Add New Skill</h2>
            <p>Enter the details for the new skill.</p>
          </Box>
          <IconButton onClick={() => setOpen(false)}>
            <CloseIcon className="cursor-pointer" />
          </IconButton>
        </Box>
        <Box className="flex flex-col gap-4 p-10">
          <TextField
            label="Skill Name"
            variant="outlined"
            fullWidth
            autoFocus
            value={name}
            onChange={handleNameChange}
          />
          <TextField
            label="Skill Description"
            variant="outlined"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            fullWidth
            rows={4}
          />
          <SelectCategory category={category} setCategory={setCategory} />
          <SelectSubCategory
            setSubCategory={setSubCategory}
            subCategory={subCategory}
          />
          <p>
            category: {category}, sub-category: {subCategory}
          </p>
          <SkillIconPicker value={icon} onChange={handleIconChange} />
          <Box className="flex flex-row justify-between items-center gap-4">
            <Box className="flex flex-col">
              <h1 className="font-bold">Status</h1>
              <p>Active skills are visible to students</p>
            </Box>
            <Switch
              defaultChecked={status}
              onChange={(e) => setStatus(e.target.checked)}
            />
          </Box>
          <Divider orientation="horizontal" />
          <Button
            onClick={() =>
              createSkill({
                name,
                description,
                icon,
                slug,
                status,
                category,
                subCategory,
                setLoading,
                setOpen,
              })
            }
            disabled={loading}
            variant="contained"
          >
            {loading ? "Adding..." : "Add Skill"}
          </Button>
        </Box>
      </Box>
    </Dialog>
  );
};

export default NewSkill;

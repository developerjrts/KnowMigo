"use client";

import Header from "@/components/categories/Header";
import NewCategory from "@/components/categories/NewCategory";
import { Box } from "@mui/material";
import { useState } from "react";

const Categories = () => {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <Box className="h-screen overflow-y-scroll">
      <Header setOpen={setOpen} />
      <NewCategory open={open} setOpen={setOpen} />
    </Box>
  );
};

export default Categories;

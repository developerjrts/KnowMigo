"use client";

import Header from "@/components/categories/Header";
import NewCategory from "@/components/categories/NewCategory";
import NewSubCategory from "@/components/categories/NewSubCategory";
import { Box } from "@mui/material";
import { useState } from "react";

const Categories = () => {
  const [openNewCategory, setOpenNewCategory] = useState<boolean>(false);
  const [openNewSubCategory, setOpenNewSubCategory] = useState<boolean>(false);

  return (
    <Box className="h-screen overflow-y-scroll">
      <Header
        setOpenNewCategory={setOpenNewCategory}
        setOpenNewSubCategory={setOpenNewSubCategory}
      />
      <NewCategory open={openNewCategory} setOpen={setOpenNewCategory} />
      <NewSubCategory
        open={openNewSubCategory}
        setOpen={setOpenNewSubCategory}
      />
    </Box>
  );
};

export default Categories;

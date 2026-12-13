import type { Request, Response } from "express";
import userModel from "../models/user.model.js";
import subCategoryModel from "../models/subCategory.model.js";

export const createSubCategory = async (req: Request, res: Response) => {
  try {
    const { name, description, icon, category, slug, status } = req.body;
    const adminId = req?.admin?._id;
    console.log({ category });

    const admin = await userModel.findById(adminId);

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    const subCategory = await subCategoryModel.findOne({ name: slug });

    if (subCategory) {
      return res.status(400).json({ message: "Sub-category already exists" });
    }

    const newSubCategory = await subCategoryModel.create({
      name,
      description,
      icon,
      slug,
      category,
      status,
      createdBy: admin._id,
    });

    res.status(201).json({
      message: "Sub-category created successfully",
      subCategory: newSubCategory,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

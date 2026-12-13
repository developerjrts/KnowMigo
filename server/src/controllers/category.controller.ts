import userModel from "../models/user.model.js";
import categoryModel from "../models/category.model.js";
import type { Request, Response } from "express";
import { log } from "node:console";
import subCategoryModel from "../models/subCategory.model.js";

const VALID_STATUSES = ["active", "inactive", "archived"];

export const createCategory = async (req: Request, res: Response) => {
  try {
    const userId = req.admin;

    if (!userId) {
      return res.status(401).json({
        status: false,
        message: "Authentication required.",
      });
    }

    const user = await userModel.findById(userId).select("role");

    if (!user) {
      return res.status(401).json({
        status: false,
        message: "Invalid or expired session.",
      });
    }

    if (user.role !== "admin") {
      return res.status(403).json({
        status: false,
        message: "You are not authorized to create categories.",
      });
    }

    const { name, description, icon, slug, status } = req.body;

    if (!name || !description || !icon || !slug) {
      return res.status(400).json({
        status: false,
        message: "Missing required fields: name, description, icon, or slug.",
      });
    }

    const isExists = await categoryModel.findOne({ slug });

    if (isExists) {
      return res.status(409).json({
        status: false,
        message: "Category with this slug already exists.",
      });
    }

    const newCategory = await categoryModel.create({
      name,
      description,
      icon,
      slug,
      status: status,
      createdBy: user._id,
    });

    return res.status(201).json({
      status: true,
      message: "Category created successfully.",
      category: newCategory,
    });
  } catch (error: any) {
    console.error("Create Category Error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        status: false,
        message: "Category with this slug already exists.",
      });
    }

    return res.status(500).json({
      status: false,
      message: "Internal server error.",
    });
  }
};

export const getCategories = async (req: Request, res: Response) => {
  try {
    const userId = req.admin;

    let filter: Record<string, any> = {
      status: "active",
    };

    if (userId) {
      const user = await userModel.findById(userId).select("role");

      if (user?.role === "admin" && req.query.status === "all") {
        filter = {};
      } else if (
        user?.role === "admin" &&
        typeof req.query.status === "string" &&
        VALID_STATUSES.includes(req.query.status)
      ) {
        filter.status = req.query.status;
      }
    }

    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 20));
    const skip = (page - 1) * limit;

    const [categories, total] = await Promise.all([
      categoryModel
        .find(filter)
        .sort({ displayOrder: 1, name: 1 })
        .skip(skip)
        .limit(limit)
        .lean(),

      categoryModel.countDocuments(filter),
    ]);

    const subCategories = await subCategoryModel.find();

    return res.status(200).json({
      status: true,
      message: "Categories fetched successfully.",
      categories,
      subCategories,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Get Categories Error:", error);

    return res.status(500).json({
      status: false,
      message: "Internal server error.",
    });
  }
};

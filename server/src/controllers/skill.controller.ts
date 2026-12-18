import type { Request, Response } from "express";
import mongoose from "mongoose";

import userModel from "../models/user.model.js";
import skillModel from "../models/skill.model.js";
import categoryModel from "../models/category.model.js";
import subCategoryModel from "../models/subCategory.model.js";

// Escape special regex characters in user search input.
const escapeRegex = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// --------------------------------------------------
// CREATE SKILL
// POST /skills/new
// --------------------------------------------------

export const createSkill = async (req: Request, res: Response) => {
  try {
    const adminId = req?.admin?._id;

    const admin = await userModel.findById(adminId);

    if (!admin) {
      return res.status(404).json({
        status: false,
        message: "Invalid admin Id",
      });
    }

    const {
      name,
      slug,
      description,
      category,
      subCategory,
      tags,
      icon,
      status,
    } = req.body;

    const existingSkill = await skillModel.findOne({ slug });

    if (existingSkill) {
      return res.status(409).json({
        status: false,
        message: "Skill already exists.",
      });
    }

    // Verify that the selected category is active.
    const existingCategory = await categoryModel.findOne({
      _id: category,
      status: "active",
    });

    if (!existingCategory) {
      return res.status(400).json({
        status: false,
        message: "Selected category is invalid or inactive.",
      });
    }

    // Verify that the subcategory belongs to the selected category.
    const existingSubCategory = await subCategoryModel.findOne({
      _id: subCategory,
      category,
      status: "active",
    });

    if (!existingSubCategory) {
      return res.status(400).json({
        status: false,
        message: "Selected subcategory is invalid or inactive.",
      });
    }

    const newSkill = await skillModel.create({
      name,
      description,
      slug,
      category,
      subCategory,
      tags,
      icon,
      status: status || "pending",
      createdBy: admin._id,
    });

    return res.status(201).json({
      status: true,
      message: "New skill added successfully.",
      newSkill,
    });
  } catch (error) {
    console.error("Create skill error:", error);

    return res.status(500).json({
      status: false,
      message: "Unable to create skill.",
    });
  }
};

// --------------------------------------------------
// GET APPROVED SKILLS
// GET /skills/approved
// Supports search, category, page and limit.
// --------------------------------------------------

export const getApprovedSkills = async (req: Request, res: Response) => {
  try {
    const search =
      typeof req.query.search === "string" ? req.query.search.trim() : "";

    const category =
      typeof req.query.category === "string" ? req.query.category.trim() : "";

    const pageValue = Number(req.query.page ?? 1);
    const limitValue = Number(req.query.limit ?? 12);

    if (
      !Number.isInteger(pageValue) ||
      pageValue < 1 ||
      !Number.isInteger(limitValue) ||
      limitValue < 1
    ) {
      return res.status(400).json({
        status: false,
        message: "Page and limit must be positive integers.",
      });
    }

    if (category && !mongoose.Types.ObjectId.isValid(category)) {
      return res.status(400).json({
        status: false,
        message: "Invalid category ID.",
      });
    }

    const page = pageValue;
    const limit = Math.min(limitValue, 50);

    // Only include skills belonging to active categories
    // and active subcategories.
    const [activeCategories, activeSubCategories] = await Promise.all([
      categoryModel.find({ status: "active" }).distinct("_id"),

      subCategoryModel.find({ status: "active" }).distinct("_id"),
    ]);

    const filter: Record<string, any> = {
      status: "approved",
      category: {
        $in: category
          ? activeCategories.filter((id) => id.toString() === category)
          : activeCategories,
      },
      subCategory: {
        $in: activeSubCategories,
      },
    };

    if (search) {
      const searchRegex = new RegExp(escapeRegex(search), "i");

      filter.$or = [
        { name: searchRegex },
        { description: searchRegex },
        { tags: searchRegex },
        { aliases: searchRegex },
      ];
    }

    const [skills, total] = await Promise.all([
      skillModel
        .find(filter)
        .select(
          "_id name slug description icon tags aliases category subCategory",
        )
        .populate({
          path: "category",
          select: "_id name icon",
        })
        .populate({
          path: "subCategory",
          select: "_id name icon",
        })
        .sort({ name: 1 })
        .skip((page - 1) * limit)
        .limit(limit),

      skillModel.countDocuments(filter),
    ]);

    const formattedSkills = skills.map((skill) => {
      const categoryData = skill.category as unknown as {
        _id: mongoose.Types.ObjectId;
        name: string;
        icon: string | null;
      };

      const subCategoryData = skill.subCategory as unknown as {
        _id: mongoose.Types.ObjectId;
        name: string;
        icon: string | null;
      };

      return {
        _id: skill._id.toString(),
        name: skill.name,
        slug: skill.slug,
        description: skill.description,
        icon: skill.icon ?? null,
        tags: skill.tags ?? [],
        aliases: skill.aliases ?? [],
        category: {
          _id: categoryData._id.toString(),
          name: categoryData.name,
          icon: categoryData.icon ?? null,
        },
        subCategory: {
          _id: subCategoryData._id.toString(),
          name: subCategoryData.name,
          icon: subCategoryData.icon ?? null,
        },
        categoryName: categoryData.name,
      };
    });

    return res.status(200).json({
      status: true,
      message: "Approved skills fetched successfully.",
      skills: formattedSkills,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        hasNextPage: page * limit < total,
        hasPreviousPage: page > 1,
      },
    });
  } catch (error) {
    console.error("Get approved skills error:", error);

    return res.status(500).json({
      status: false,
      message: "Unable to fetch approved skills.",
    });
  }
};

// --------------------------------------------------
// GET ACTIVE SKILL CATEGORIES
// GET /skills/categories
// --------------------------------------------------

export const getSkillCategories = async (_req: Request, res: Response) => {
  try {
    const categories = await categoryModel
      .find({ status: "active" })
      .select("_id name slug description icon image displayNumber")
      .sort({ displayNumber: 1, name: 1 })
      .lean();

    const categoryIds = categories.map((category) => category._id);

    const subCategories = await subCategoryModel
      .find({
        category: { $in: categoryIds },
        status: "active",
      })
      .select("_id name slug description icon category displayOrder")
      .sort({ displayOrder: 1, name: 1 })
      .lean();

    const subCategoriesByCategory = new Map<string, typeof subCategories>();

    subCategories.forEach((subCategory) => {
      const categoryId = subCategory.category.toString();
      const existing = subCategoriesByCategory.get(categoryId) ?? [];

      existing.push(subCategory);
      subCategoriesByCategory.set(categoryId, existing);
    });

    const formattedCategories = categories.map((category) => ({
      ...category,
      _id: category._id.toString(),
      subCategories: (
        subCategoriesByCategory.get(category._id.toString()) ?? []
      ).map((subCategory) => ({
        ...subCategory,
        _id: subCategory._id.toString(),
        category: subCategory.category.toString(),
      })),
    }));

    return res.status(200).json({
      status: true,
      message: "Skill categories fetched successfully.",
      categories: formattedCategories,
    });
  } catch (error) {
    console.error("Get skill categories error:", error);

    return res.status(500).json({
      status: false,
      message: "Unable to fetch skill categories.",
    });
  }
};

// --------------------------------------------------
// GET SINGLE APPROVED SKILL
// GET /skills/:id
// --------------------------------------------------

export const getSkillById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (typeof id !== "string" || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        status: false,
        message: "Invalid skill ID.",
      });
    }

    const skill = await skillModel
      .findOne({
        _id: id,
        status: "approved",
      })
      .select(
        "_id name slug description icon tags aliases category subCategory createdAt",
      )
      .populate({
        path: "category",
        select: "_id name slug description icon image",
        match: { status: "active" },
      })
      .populate({
        path: "subCategory",
        select: "_id name slug description icon",
        match: { status: "active" },
      })
      .lean();

    if (!skill || !skill.category || !skill.subCategory) {
      return res.status(404).json({
        status: false,
        message: "Skill not found.",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Skill details fetched successfully.",
      skill,
    });
  } catch (error) {
    console.error("Get skill details error:", error);

    return res.status(500).json({
      status: false,
      message: "Unable to fetch skill details.",
    });
  }
};

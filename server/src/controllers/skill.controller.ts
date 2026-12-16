import type { Request, Response } from "express";
import userModel from "../models/user.model.js";
import skillModel from "../models/skill.model.js";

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

    const skill = await skillModel.findOne({
      slug,
    });

    if (skill) {
      return res.status(404).json({
        status: false,
        message: "Skill already exists.",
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
      status,
      createdBy: admin._id,
    });

    res.status(201).json({
      message: "New Skill added",
      status: true,
      newSkill,
    });
  } catch (error) {
    console.log(error);
    res.status(501).json({
      status: false,
      message: "Something went wrong.",
    });
  }
};

export const getApprovedSkills = async (req: Request, res: Response) => {
  try {
    const skills = await skillModel
      .find({ status: "approved" })
      .select("_id name icon category subCategory")
      .populate({
        path: "category",
        select: "_id name icon",
      })
      .populate({
        path: "subCategory",
        select: "_id name icon",
      })
      .sort({ name: 1 });

    const formattedSkills = skills.map((skill) => {
      const category = skill.category as unknown as {
        _id: string;
        name: string;
        icon: string | null;
      } | null;

      const subCategory = skill.subCategory as unknown as {
        _id: string;
        name: string;
        icon: string | null;
      } | null;

      return {
        _id: skill._id.toString(),
        name: skill.name,
        icon: skill.icon ?? null,

        category: category
          ? {
              _id: category._id.toString(),
              name: category.name,
              icon: category.icon ?? null,
            }
          : null,

        subCategory: subCategory
          ? {
              _id: subCategory._id.toString(),
              name: subCategory.name,
              icon: subCategory.icon ?? null,
            }
          : null,

        // Preserve compatibility with your existing frontend.
        categoryName: category?.name ?? "Uncategorized",
      };
    });

    return res.status(200).json({
      status: true,
      message: "Approved skills fetched successfully.",
      skills: formattedSkills,
    });
  } catch (error) {
    console.error("Get approved skills error:", error);

    return res.status(500).json({
      status: false,
      message: "Unable to fetch approved skills.",
    });
  }
};

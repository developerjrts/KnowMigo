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

import type { Request, Response } from "express";
import mongoose from "mongoose";

import skillModel from "../models/skill.model.js";
import userModel from "../models/user.model.js";

type AuthenticatedRequest = Request & {
  user?: any;
};

const escapeRegex = (value: string): string => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

const skillPopulation = [
  {
    path: "skillsOffered",
    select: "name slug description icon category subCategory",
    populate: [
      {
        path: "category",
        select: "name icon",
      },
      {
        path: "subCategory",
        select: "name icon",
      },
    ],
  },
  {
    path: "skillsWanted",
    select: "name slug description icon category subCategory",
    populate: [
      {
        path: "category",
        select: "name icon",
      },
      {
        path: "subCategory",
        select: "name icon",
      },
    ],
  },
];

export const getUser = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const user = req.user;

    if (!user) {
      return res.status(401).json({
        message: "Invalid session code",
        status: false,
      });
    }

    await user.populate([
      {
        path: "skillsOffered",
        select: "name slug description icon category subCategory",
        populate: [
          {
            path: "category",
            select: "name icon",
          },
          {
            path: "subCategory",
            select: "name icon",
          },
        ],
      },
      {
        path: "skillsWanted",
        select: "name slug description icon category subCategory",
        populate: [
          {
            path: "category",
            select: "name icon",
          },
          {
            path: "subCategory",
            select: "name icon",
          },
        ],
      },
    ]);

    return res.status(200).json({
      message: "User fetched successfully.",
      status: true,
      user,
    });
  } catch (error) {
    console.error("Get user error:", error);

    return res.status(500).json({
      message: "Unable to fetch user.",
      status: false,
    });
  }
};

export const updateProfile = async (
  req: AuthenticatedRequest,
  res: Response,
) => {
  try {
    const user = req.user;

    if (!user) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized. Please sign in again.",
      });
    }

    const {
      name,
      username,
      bio,
      dateOfBirth,
      education,
      location,
      skillsOffered,
      skillsWanted,
      socialLinks,
    } = req.body;

    const updateData: Record<string, unknown> = {};

    // Name validation
    if (name !== undefined) {
      if (typeof name !== "string" || name.trim().length < 2) {
        return res.status(400).json({
          status: false,
          message: "Name must contain at least 2 characters.",
        });
      }

      updateData.name = name.trim();
    }

    // Username validation and uniqueness
    if (username !== undefined) {
      if (
        typeof username !== "string" ||
        !/^[a-zA-Z0-9_]{3,30}$/.test(username.trim())
      ) {
        return res.status(400).json({
          status: false,
          message:
            "Username must contain 3–30 letters, numbers, or underscores.",
        });
      }

      const normalizedUsername = username.trim().toLowerCase();

      const existingUser = await userModel.findOne({
        username: normalizedUsername,
        _id: { $ne: user._id },
      });

      if (existingUser) {
        return res.status(409).json({
          status: false,
          message: "This username is already taken.",
        });
      }

      updateData.username = normalizedUsername;
    }

    // Bio validation
    if (bio !== undefined) {
      if (typeof bio !== "string" || bio.length > 500) {
        return res.status(400).json({
          status: false,
          message: "Bio cannot exceed 500 characters.",
        });
      }

      updateData.bio = bio.trim();
    }

    // Date of birth validation
    if (dateOfBirth !== undefined) {
      if (dateOfBirth === null || dateOfBirth === "") {
        updateData.dateOfBirth = null;
      } else {
        if (
          typeof dateOfBirth !== "string" ||
          !/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth)
        ) {
          return res.status(400).json({
            status: false,
            message: "Date of birth must use YYYY-MM-DD format.",
          });
        }

        const parsedDate = new Date(`${dateOfBirth}T00:00:00.000Z`);

        if (
          Number.isNaN(parsedDate.getTime()) ||
          parsedDate.toISOString().slice(0, 10) !== dateOfBirth ||
          parsedDate > new Date()
        ) {
          return res.status(400).json({
            status: false,
            message: "Please provide a valid date of birth.",
          });
        }

        updateData.dateOfBirth = dateOfBirth;
      }
    }

    // Education validation
    if (education !== undefined) {
      if (
        !education ||
        typeof education !== "object" ||
        Array.isArray(education)
      ) {
        return res.status(400).json({
          status: false,
          message: "Invalid education details.",
        });
      }

      const {
        institution,
        degree,
        department,
        graduationYear,
        currentYear,
        currentlyStudying,
      } = education;

      // Validate basic education fields
      if (
        (institution !== undefined && typeof institution !== "string") ||
        (degree !== undefined && typeof degree !== "string") ||
        (department !== undefined && typeof department !== "string") ||
        (graduationYear !== undefined &&
          graduationYear !== null &&
          graduationYear !== "" &&
          (!Number.isInteger(Number(graduationYear)) ||
            Number(graduationYear) < 1900 ||
            Number(graduationYear) > 2200))
      ) {
        return res.status(400).json({
          status: false,
          message: "Invalid education details.",
        });
      }

      // Validate current academic year
      const validAcademicYears = [
        "",
        "First Year",
        "Second Year",
        "Third Year",
        "Fourth Year",
        "Final Year",
        "Graduated",
      ];

      if (
        currentYear !== undefined &&
        (typeof currentYear !== "string" ||
          !validAcademicYears.includes(currentYear))
      ) {
        return res.status(400).json({
          status: false,
          message: "Invalid current academic year.",
        });
      }

      // Validate studying status
      if (
        currentlyStudying !== undefined &&
        typeof currentlyStudying !== "boolean"
      ) {
        return res.status(400).json({
          status: false,
          message: "Invalid currently studying value.",
        });
      }

      // Update institution, degree and department
      for (const field of ["institution", "degree", "department"] as const) {
        if (education[field] !== undefined) {
          updateData[`education.${field}`] = education[field].trim();
        }
      }

      // Update graduation year
      if (graduationYear !== undefined) {
        updateData["education.graduationYear"] =
          graduationYear === null || graduationYear === ""
            ? null
            : Number(graduationYear);
      }

      // Update current academic year
      if (currentYear !== undefined) {
        updateData["education.currentYear"] = currentYear;
      }

      // Update studying status
      if (currentlyStudying !== undefined) {
        updateData["education.currentlyStudying"] = currentlyStudying;
      }
    }

    // Location validation
    if (location !== undefined) {
      if (
        !location ||
        typeof location !== "object" ||
        Array.isArray(location)
      ) {
        return res.status(400).json({
          status: false,
          message: "Invalid location details.",
        });
      }

      for (const field of ["city", "state", "country"] as const) {
        if (location[field] !== undefined) {
          if (typeof location[field] !== "string") {
            return res.status(400).json({
              status: false,
              message: "Invalid location details.",
            });
          }

          updateData[`location.${field}`] = location[field].trim();
        }
      }
    }

    // Social links validation
    if (socialLinks !== undefined) {
      if (
        !socialLinks ||
        typeof socialLinks !== "object" ||
        Array.isArray(socialLinks)
      ) {
        return res.status(400).json({
          status: false,
          message: "Invalid social links.",
        });
      }

      const allowedSocialFields = [
        "github",
        "linkedIn",
        "instagram",
        "portfolio",
      ] as const;

      if (
        Object.keys(socialLinks).some(
          (key) =>
            !allowedSocialFields.includes(
              key as (typeof allowedSocialFields)[number],
            ),
        )
      ) {
        return res.status(400).json({
          status: false,
          message: "Invalid social link field.",
        });
      }

      for (const field of allowedSocialFields) {
        if (socialLinks[field] !== undefined) {
          if (
            typeof socialLinks[field] !== "string" ||
            socialLinks[field].length > 500
          ) {
            return res.status(400).json({
              status: false,
              message: "Social links must be valid strings.",
            });
          }

          updateData[`socialLinks.${field}`] = socialLinks[field].trim();
        }
      }
    }

    // Validate skill arrays
    for (const skills of [skillsOffered, skillsWanted]) {
      if (skills === undefined) continue;

      if (
        !Array.isArray(skills) ||
        skills.length > 50 ||
        skills.some(
          (id) =>
            typeof id !== "string" || !mongoose.Types.ObjectId.isValid(id),
        )
      ) {
        return res.status(400).json({
          status: false,
          message: "Invalid skills provided.",
        });
      }
    }

    // Verify that all selected skills are approved
    const offeredIds =
      skillsOffered === undefined ? undefined : [...new Set(skillsOffered)];

    const wantedIds =
      skillsWanted === undefined ? undefined : [...new Set(skillsWanted)];

    const allSkillIds = [...(offeredIds ?? []), ...(wantedIds ?? [])];

    const uniqueSkillIds = [...new Set(allSkillIds)];

    if (uniqueSkillIds.length > 0) {
      const approvedCount = await skillModel.countDocuments({
        _id: { $in: uniqueSkillIds },
        status: "approved",
      });

      if (approvedCount !== uniqueSkillIds.length) {
        return res.status(400).json({
          status: false,
          message: "One or more skills are invalid or not approved.",
        });
      }
    }

    if (offeredIds !== undefined) {
      updateData.skillsOffered = offeredIds;
    }

    if (wantedIds !== undefined) {
      updateData.skillsWanted = wantedIds;
    }

    // Check for empty update
    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        status: false,
        message: "No valid profile fields provided.",
      });
    }

    // Update user
    const updatedUser = await userModel
      .findByIdAndUpdate(
        user._id,
        { $set: updateData },
        {
          new: true,
          runValidators: true,
        },
      )
      .populate("skillsOffered", "name slug")
      .populate("skillsWanted", "name slug");

    if (!updatedUser) {
      return res.status(404).json({
        status: false,
        message: "User not found.",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Profile updated successfully.",
      user: updatedUser,
    });
  } catch (error) {
    console.error("Update profile error:", error);

    if (
      error instanceof mongoose.Error.ValidationError ||
      error instanceof mongoose.Error.CastError
    ) {
      return res.status(400).json({
        status: false,
        message: "Invalid profile data.",
      });
    }

    return res.status(500).json({
      status: false,
      message: "Something went wrong while updating your profile.",
    });
  }
};

// --------------------------------------------------
// GET MY SKILLS
// GET /user/skills
// --------------------------------------------------

export const getMySkills = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const user = req.user;

    if (!user) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized. Please sign in again.",
      });
    }

    const updatedUser = await userModel
      .findById(user._id)
      .select("skillsOffered skillsWanted")
      .populate(skillPopulation);

    if (!updatedUser) {
      return res.status(404).json({
        status: false,
        message: "User not found.",
      });
    }

    return res.status(200).json({
      status: true,
      message: "My skills fetched successfully.",
      skills: {
        offered: updatedUser.skillsOffered,
        wanted: updatedUser.skillsWanted,
      },
    });
  } catch (error) {
    console.error("Get my skills error:", error);

    return res.status(500).json({
      status: false,
      message: "Unable to fetch your skills.",
    });
  }
};

// --------------------------------------------------
// ADD MY SKILL
// POST /user/skills
// --------------------------------------------------

export const addMySkill = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const user = req.user;

    if (!user) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized. Please sign in again.",
      });
    }

    const { skillId, type } = req.body;

    // Validate request body.
    if (
      typeof skillId !== "string" ||
      !mongoose.Types.ObjectId.isValid(skillId)
    ) {
      return res.status(400).json({
        status: false,
        message: "Please provide a valid skill ID.",
      });
    }

    if (!["offered", "wanted"].includes(type)) {
      return res.status(400).json({
        status: false,
        message: "Type must be either offered or wanted.",
      });
    }

    // Only approved skills from active categories
    // and active subcategories can be selected.
    const skill = await skillModel
      .findOne({
        _id: skillId,
        status: "approved",
      })
      .populate({
        path: "category",
        match: { status: "active" },
        select: "_id",
      })
      .populate({
        path: "subCategory",
        match: { status: "active" },
        select: "_id",
      });

    if (!skill || !skill.category || !skill.subCategory) {
      return res.status(404).json({
        status: false,
        message: "Skill not found or unavailable.",
      });
    }

    const field = type === "offered" ? "skillsOffered" : "skillsWanted";

    // $addToSet prevents duplicate skill references.
    const updatedUser = await userModel
      .findByIdAndUpdate(
        user._id,
        {
          $addToSet: {
            [field]: skill._id,
          },
        },
        {
          new: true,
          runValidators: true,
        },
      )
      .populate(skillPopulation);

    if (!updatedUser) {
      return res.status(404).json({
        status: false,
        message: "User not found.",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Skill added successfully.",
      skills: {
        offered: updatedUser.skillsOffered,
        wanted: updatedUser.skillsWanted,
      },
    });
  } catch (error) {
    console.error("Add my skill error:", error);

    return res.status(500).json({
      status: false,
      message: "Unable to add skill.",
    });
  }
};

// --------------------------------------------------
// REMOVE MY SKILL
// DELETE /user/skills/:skillId
// --------------------------------------------------

export const removeMySkill = async (
  req: AuthenticatedRequest,
  res: Response,
) => {
  try {
    const user = req.user;

    if (!user) {
      return res.status(401).json({
        status: false,
        message: "Unauthorized. Please sign in again.",
      });
    }

    const { skillId } = req.params;
    const { type } = req.query;

    if (
      typeof skillId !== "string" ||
      !mongoose.Types.ObjectId.isValid(skillId)
    ) {
      return res.status(400).json({
        status: false,
        message: "Please provide a valid skill ID.",
      });
    }

    if (typeof type !== "string" || !["offered", "wanted"].includes(type)) {
      return res.status(400).json({
        status: false,
        message: "Type must be either offered or wanted.",
      });
    }

    const field = type === "offered" ? "skillsOffered" : "skillsWanted";

    // $pull removes only the selected skill.
    const updatedUser = await userModel
      .findByIdAndUpdate(
        user._id,
        {
          $pull: {
            [field]: new mongoose.Types.ObjectId(skillId),
          },
        },
        {
          new: true,
        },
      )
      .populate(skillPopulation);

    if (!updatedUser) {
      return res.status(404).json({
        status: false,
        message: "User not found.",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Skill removed successfully.",
      skills: {
        offered: updatedUser.skillsOffered,
        wanted: updatedUser.skillsWanted,
      },
    });
  } catch (error) {
    console.error("Remove my skill error:", error);

    return res.status(500).json({
      status: false,
      message: "Unable to remove skill.",
    });
  }
};

// --------------------------------------------------
// EXPLORE STUDENTS
// GET /user/students
// Supports search, skill, type, page and limit.
// --------------------------------------------------

export const getStudents = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const search =
      typeof req.query.search === "string" ? req.query.search.trim() : "";

    const skill =
      typeof req.query.skill === "string" ? req.query.skill.trim() : "";

    const type = typeof req.query.type === "string" ? req.query.type : "all";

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

    if (!["all", "offered", "wanted"].includes(type)) {
      return res.status(400).json({
        status: false,
        message: "Type must be all, offered or wanted.",
      });
    }

    if (skill && !mongoose.Types.ObjectId.isValid(skill)) {
      return res.status(400).json({
        status: false,
        message: "Invalid skill ID.",
      });
    }

    const page = pageValue;
    const limit = Math.min(limitValue, 50);

    const filter: Record<string, any> = {
      _id: { $ne: req.user._id },
      isVerified: true,
      visibility: "public",
      accountStatus: "active",
    };

    const conditions: Record<string, any>[] = [];

    // Search by name or username.
    if (search) {
      const searchRegex = new RegExp(escapeRegex(search), "i");

      conditions.push({
        $or: [{ name: searchRegex }, { username: searchRegex }],
      });
    }

    // Filter students by skill.
    if (skill) {
      const skillObjectId = new mongoose.Types.ObjectId(skill);

      if (type === "offered") {
        conditions.push({
          skillsOffered: skillObjectId,
        });
      } else if (type === "wanted") {
        conditions.push({
          skillsWanted: skillObjectId,
        });
      } else {
        conditions.push({
          $or: [
            { skillsOffered: skillObjectId },
            { skillsWanted: skillObjectId },
          ],
        });
      }
    }

    if (conditions.length) {
      filter.$and = conditions;
    }

    const [students, total] = await Promise.all([
      userModel
        .find(filter)
        .select(
          "name username avatar bio education location skillsOffered skillsWanted stats createdAt",
        )
        .populate({
          path: "skillsOffered",
          select: "name slug icon",
        })
        .populate({
          path: "skillsWanted",
          select: "name slug icon",
        })
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      userModel.countDocuments(filter),
    ]);

    return res.status(200).json({
      status: true,
      message: "Students fetched successfully.",
      students,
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
    console.error("Get students error:", error);

    return res.status(500).json({
      status: false,
      message: "Unable to fetch students.",
    });
  }
};

// --------------------------------------------------
// GET STUDENT PROFILE
// GET /user/students/:studentId
// --------------------------------------------------

export const getStudentById = async (
  req: AuthenticatedRequest,
  res: Response,
) => {
  try {
    const { studentId } = req.params;

    // Validate student ID
    if (
      typeof studentId !== "string" ||
      !mongoose.Types.ObjectId.isValid(studentId)
    ) {
      return res.status(400).json({
        status: false,
        message: "Invalid student ID.",
      });
    }

    // Fetch only verified, public and active student profiles
    const student = await userModel
      .findOne({
        _id: studentId,
        isVerified: true,
        visibility: "public",
        accountStatus: "active",
      })
      .select(
        "name username avatar coverImage bio education location skillsOffered skillsWanted socialLinks stats createdAt",
      )
      .populate(skillPopulation)
      .lean();

    if (!student) {
      return res.status(404).json({
        status: false,
        message: "Student profile not found or unavailable.",
      });
    }

    return res.status(200).json({
      status: true,
      message: "Student profile fetched successfully.",
      student,
    });
  } catch (error) {
    console.error("Get student profile error:", error);

    return res.status(500).json({
      status: false,
      message: "Unable to fetch student profile.",
    });
  }
};

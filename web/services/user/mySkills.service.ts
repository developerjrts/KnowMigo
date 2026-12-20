import api from "@/api/api";

// --------------------------------------------------
// TYPES
// --------------------------------------------------

export interface MySkillGroup {
  _id: string;
  name: string;
  icon: string | null;
}

export interface MySkill {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  icon: string | null;
  category: MySkillGroup | null;
  subCategory: MySkillGroup | null;
}

export type MySkillType = "offered" | "wanted";

export interface MySkillsData {
  offered: MySkill[];
  wanted: MySkill[];
}

interface MySkillsResponse {
  status: boolean;
  message: string;
  skills: MySkillsData;
}

// --------------------------------------------------
// GET MY SKILLS
// GET /user/skills
// --------------------------------------------------

export const getMySkills = async (): Promise<MySkillsData> => {
  const { data } = await api.get<MySkillsResponse>("/user/skills");

  if (!data.status) {
    throw new Error(data.message || "Unable to fetch your skills.");
  }

  return data.skills;
};

// --------------------------------------------------
// ADD MY SKILL
// POST /user/skills
// --------------------------------------------------

export const addMySkill = async (
  skillId: string,
  type: MySkillType,
): Promise<MySkillsData> => {
  const { data } = await api.post<MySkillsResponse>("/user/skills", {
    skillId,
    type,
  });

  if (!data.status) {
    throw new Error(data.message || "Unable to add skill.");
  }

  return data.skills;
};

// --------------------------------------------------
// REMOVE MY SKILL
// DELETE /user/skills/:skillId?type=...
// --------------------------------------------------

export const removeMySkill = async (
  skillId: string,
  type: MySkillType,
): Promise<MySkillsData> => {
  const { data } = await api.delete<MySkillsResponse>(
    `/user/skills/${skillId}`,
    {
      params: { type },
    },
  );

  if (!data.status) {
    throw new Error(data.message || "Unable to remove skill.");
  }

  return data.skills;
};

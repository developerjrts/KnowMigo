import api from "@/api/api";
import type { SkillOption } from "./getApprovedSkills.service";

interface GetSkillByIdResponse {
  status: boolean;
  message: string;
  skill: SkillOption;
}

const getSkillById = async (skillId: string): Promise<SkillOption> => {
  if (!skillId) {
    throw new Error("Skill ID is required.");
  }

  const { data } = await api.get<GetSkillByIdResponse>(`/skills/${skillId}`);

  if (!data.status) {
    throw new Error(data.message || "Unable to fetch skill details.");
  }

  return data.skill;
};

export default getSkillById;

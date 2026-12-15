import api from "@/api/api";

export interface SkillOption {
  _id: string;
  name: string;
  categoryName: string;
}

interface GetApprovedSkillsResponse {
  status: boolean;
  message: string;
  skills: SkillOption[];
}

const getApprovedSkills = async (): Promise<SkillOption[]> => {
  const { data } = await api.get<GetApprovedSkillsResponse>("/skills/approved");

  if (!data.status) {
    throw new Error(data.message || "Unable to fetch approved skills.");
  }

  return data.skills;
};

export default getApprovedSkills;

import api from "@/api/api";

export interface SkillGroupOption {
  _id: string;
  name: string;
  icon: string | null;
}

export interface SkillOption {
  _id: string;
  name: string;
  slug: string;
  description: string;
  icon: string | null;
  tags: string[];
  aliases: string[];
  category: SkillGroupOption;
  subCategory: SkillGroupOption;
  categoryName: string;
}

export interface SkillPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface GetApprovedSkillsParams {
  search?: string;
  category?: string;
  page?: number;
  limit?: number;
}

interface GetApprovedSkillsResponse {
  status: boolean;
  message: string;
  skills: SkillOption[];
  pagination: SkillPagination;
}

const getApprovedSkills = async (
  params: GetApprovedSkillsParams = {},
): Promise<{
  skills: SkillOption[];
  pagination: SkillPagination;
}> => {
  const { data } = await api.get<GetApprovedSkillsResponse>(
    "/skills/approved",
    {
      params: {
        search: params.search || undefined,
        category: params.category || undefined,
        page: params.page ?? 1,
        limit: params.limit ?? 12,
      },
    },
  );

  if (!data.status) {
    throw new Error(data.message || "Unable to fetch approved skills.");
  }

  return {
    skills: data.skills,
    pagination: data.pagination,
  };
};

export default getApprovedSkills;

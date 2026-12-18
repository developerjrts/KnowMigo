import api from "@/api/api";

export interface SkillSubCategoryOption {
  _id: string;
  name: string;
  slug: string;
  description: string;
  icon: string | null;
  category: string;
  displayOrder: number;
}

export interface SkillCategoryOption {
  _id: string;
  name: string;
  slug: string;
  description: string;
  icon: string | null;
  image: string | null;
  displayNumber: number;
  subCategories: SkillSubCategoryOption[];
}

interface GetSkillCategoriesResponse {
  status: boolean;
  message: string;
  categories: SkillCategoryOption[];
}

const getSkillCategories = async (): Promise<SkillCategoryOption[]> => {
  const { data } =
    await api.get<GetSkillCategoriesResponse>("/skills/categories");

  if (!data.status) {
    throw new Error(data.message || "Unable to fetch skill categories.");
  }

  return data.categories;
};

export default getSkillCategories;

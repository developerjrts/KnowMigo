import api from "@/api/api";

// --------------------------------------------------
// TYPES
// --------------------------------------------------

export type StudentSkillType = "all" | "offered" | "wanted";

export interface StudentSkill {
  _id: string;
  name: string;
  slug: string;
  icon: string | null;
}

export interface StudentEducation {
  institution: string;
  currentYear: string;
  currentlyStudying: boolean;
  degree: string;
  department: string;
  graduationYear: number | null;
}

export interface StudentLocation {
  city: string;
  state: string;
  country: string;
}

export interface StudentStats {
  sessionCompleted: number;
  sessionTaught: number;
  sessionLearned: number;
  ratingAverage: number;
  ratingCount: number;
}

export interface Student {
  _id: string;
  name: string;
  username: string;
  avatar: string | null;
  bio: string;
  education: StudentEducation;
  location: StudentLocation;
  skillsOffered: StudentSkill[];
  skillsWanted: StudentSkill[];
  stats: StudentStats;
  createdAt: string;
}

export interface StudentPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface GetStudentsParams {
  search?: string;
  skill?: string;
  type?: StudentSkillType;
  page?: number;
  limit?: number;
}

interface GetStudentsResponse {
  status: boolean;
  message: string;
  students: Student[];
  pagination: StudentPagination;
}

// --------------------------------------------------
// GET EXPLORE STUDENTS
// GET /user/students
// --------------------------------------------------

export const getStudents = async (
  params: GetStudentsParams = {},
): Promise<{
  students: Student[];
  pagination: StudentPagination;
}> => {
  const { data } = await api.get<GetStudentsResponse>("/user/students", {
    params: {
      search: params.search || undefined,
      skill: params.skill || undefined,
      type: params.type ?? "all",
      page: params.page ?? 1,
      limit: params.limit ?? 12,
    },
  });

  if (!data.status) {
    throw new Error(data.message || "Unable to fetch students.");
  }

  return {
    students: data.students,
    pagination: data.pagination,
  };
};

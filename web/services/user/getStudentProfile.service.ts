import api from "@/api/api";

export interface StudentProfileSkill {
  _id: string;
  name: string;
  slug: string;
  icon: string | null;
}

export interface StudentProfileEducation {
  institution?: string;
  currentYear?: string;
  currentlyStudying?: boolean;
  degree?: string;
  department?: string;
  graduationYear?: number | null;
}

export interface StudentProfileLocation {
  city?: string;
  state?: string;
  country?: string;
}

export interface StudentProfileStats {
  sessionCompleted: number;
  sessionTaught: number;
  sessionLearned: number;
  ratingAverage: number;
  ratingCount: number;
}

export interface StudentProfileData {
  _id: string;
  name: string;
  username: string;
  avatar: string | null;
  bio?: string;
  education?: StudentProfileEducation;
  location?: StudentProfileLocation;
  skillsOffered: StudentProfileSkill[];
  skillsWanted: StudentProfileSkill[];
  stats?: StudentProfileStats;
  createdAt?: string;
}

interface GetStudentProfileResponse {
  status: boolean;
  message: string;
  student: StudentProfileData;
}

export const getStudentProfile = async (
  studentId: string,
): Promise<StudentProfileData> => {
  if (!studentId) {
    throw new Error("Student ID is required.");
  }

  const { data } = await api.get<GetStudentProfileResponse>(
    `/user/students/${studentId}`,
  );

  if (!data.status || !data.student) {
    throw new Error(data.message || "Unable to fetch student profile.");
  }

  return data.student;
};

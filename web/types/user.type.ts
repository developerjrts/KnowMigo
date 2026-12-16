export interface Education {
  institution: string;
  degree: string;
  department: string;
  currentYear: string;
  currentlyStudying: boolean;
  graduationYear: number | null;
}

export interface Location {
  city: string;
  state: string;
  country: string;
}

export interface SocialLinks {
  github: string;
  linkedIn: string;
  instagram: string;
  portfolio: string;
}

export interface SkillGroupReference {
  _id: string;
  name: string;
  icon?: string | null;
}

export interface SkillReference {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  icon?: string | null;
  category?: SkillGroupReference | string | null;
  subCategory?: SkillGroupReference | string | null;
}

export type UserSkill = string | SkillReference;

export interface Stats {
  sessionCompleted: number;
  sessionTaught: number;
  sessionLearned: number;
  ratingAverage: number;
  ratingCount: number;
}

export interface User {
  _id: string;
  name: string;
  username: string;
  email: string;
  role: "user" | "admin" | string;
  isVerified: boolean;

  avatar: string | null;
  coverImage: string | null;
  bio: string;
  dateOfBirth: string | null;

  skillsOffered: UserSkill[];
  skillsWanted: UserSkill[];

  visibility: "public" | "private" | string;
  accountStatus: "active" | "suspended" | "deactivated" | string;

  education: Education;
  location: Location;
  socialLinks: SocialLinks;
  stats: Stats;

  createdAt: string;
  updatedAt: string;
  __v: number;
}

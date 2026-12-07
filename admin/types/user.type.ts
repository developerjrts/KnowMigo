export interface Education {
  institution: string;
  degree: string;
  department: string;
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

export interface Stats {
  sessionCompleted: number;
  sessionTaught: number;
  sessionLearned: number;
  ratingAverage: number;
  ratingCount: number;
}

export interface Admin {
  _id: string;
  name: string;
  username: string;
  email: string;
  role: "user" | "admin" | string;
  isVerified: boolean;
  avatar: string;
  coverImage: string | null;
  bio: string;
  dateOfBirth: Date | null;
  skillsOffered: string[];
  skillsWanted: string[];
  visibility: "public" | "private" | string;
  accountStatus: "active" | "inactive" | string;
  education: Education;
  location: Location;
  socialLinks: SocialLinks;
  stats: Stats;
  createdAt: Date;
  updatedAt: Date;
  __v: number;
}

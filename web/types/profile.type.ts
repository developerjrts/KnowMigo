export interface ProfileUpdatePayload {
  name: string;
  bio: string;

  education: {
    institution: string;
    degree: string;
    department: string;
    graduationYear: number | null;
  };

  location: {
    city: string;
    state: string;
    country: string;
  };

  skillsOffered: string[];
  skillsWanted: string[];

  socialLinks: {
    github: string;
    linkedIn: string;
    instagram: string;
    portfolio: string;
  };
}

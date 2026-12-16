import api from "@/api/api";

export interface ProfileUpdatePayload {
  name: string;
  username: string;
  bio: string;
  dateOfBirth: string | null;

  education: {
    institution: string;
    degree: string;
    department: string;
    currentYear: string;
    currentlyStudying: boolean;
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

const updateProfile = async (payload: ProfileUpdatePayload) => {
  const { data } = await api.patch("/user/update", payload);

  if (!data.status) {
    throw new Error(data.message || "Unable to update your profile.");
  }

  return data.user;
};

export default updateProfile;

import type { User } from "@/types/user.type";

export const getProfileCompletion = (user: User): number => {
  const checks = [
    // Basic information
    Boolean(user.name?.trim()),
    Boolean(user.username?.trim()),
    Boolean(user.dateOfBirth),
    Boolean(user.bio?.trim()),

    // Education
    Boolean(user.education?.institution?.trim()),
    Boolean(user.education?.degree?.trim()),
    Boolean(user.education?.department?.trim()),
    Boolean(user.education?.currentYear?.trim()),
    user.education?.graduationYear != null,

    // Location
    Boolean(user.location?.city?.trim()),
    Boolean(user.location?.state?.trim()),
    Boolean(user.location?.country?.trim()),

    // Skills
    Boolean(user.skillsOffered?.length),
    Boolean(user.skillsWanted?.length),
  ];

  const completed = checks.filter(Boolean).length;

  return Math.round((completed / checks.length) * 100);
};

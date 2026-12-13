import { User } from "@/types/user.type";

export const getProfileCompletion = (user: User) => {
  const checks = [
    Boolean(user.name?.trim()),
    Boolean(user.username?.trim()),
    Boolean(user.avatar?.trim()),
    Boolean(user.coverImage?.trim()),
    Boolean(user.bio?.trim()),

    Boolean(user.education?.institution?.trim()),
    Boolean(user.education?.degree?.trim()),
    Boolean(user.education?.department?.trim()),
    Boolean(user.education?.graduationYear),

    Boolean(user.location?.city?.trim()),
    Boolean(user.location?.state?.trim()),
    Boolean(user.location?.country?.trim()),

    Boolean(user.skillsOffered?.length),
    Boolean(user.skillsWanted?.length),

    Boolean(user.socialLinks?.github?.trim()),
    Boolean(user.socialLinks?.linkedIn?.trim()),
    Boolean(user.socialLinks?.instagram?.trim()),
    Boolean(user.socialLinks?.portfolio?.trim()),
  ];

  const completed = checks.filter(Boolean).length;

  return Math.round((completed / checks.length) * 100);
};

"use client";

import React, { useEffect, useState } from "react";

import { Box, Paper, Alert } from "@mui/material";

import { useUser } from "@/context/user.context";

import ProfileFormHeader from "./ProfileFormHeader";
import ProfileAvatar from "./ProfileAvatar";
import BasicInformation, { BasicInformationData } from "./BasicInformation";
import AboutSection from "./AboutSection";
import LocationSection, { LocationData } from "./LocationSection";
import EducationSection, { EducationData } from "./EducationSection";
import SkillsSection, { SkillsData, SkillOption } from "./SkillsSection";
import SocialLinksSection, { SocialLinksData } from "./SocialLinksSection";
import ProfileFormActions from "./ProfileFormActions";

// Shape based on the existing KnowMigo user structure.
interface ProfileUser {
  name: string;
  username: string;
  avatar?: string;
  bio?: string;

  education?: {
    institution?: string;
    degree?: string;
    department?: string;
    graduationYear?: number | string;
  };

  location?: {
    city?: string;
    state?: string;
    country?: string;
  };

  skillsOffered?: Array<string | { _id: string }>;
  skillsWanted?: Array<string | { _id: string }>;

  socialLinks?: {
    github?: string;
    linkedIn?: string;
    instagram?: string;
    portfolio?: string;
  };

  headline?: string;
}

export interface ProfileUpdatePayload {
  name: string;
  username: string;
  bio: string;

  education: {
    institution: string;
    degree: string;
    department: string;
    graduationYear: string;
  };

  location: LocationData;

  skillsOffered: string[];
  skillsWanted: string[];

  socialLinks: {
    github: string;
    linkedIn: string;
    instagram: string;
    portfolio: string;
  };

  avatar: File | null;
}

interface ProfileEditProps {
  availableSkills: SkillOption[];
  skillsLoading?: boolean;
  onSave: (payload: ProfileUpdatePayload) => Promise<void>;
}

const getSkillIds = (skills: ProfileUser["skillsOffered"]): string[] => {
  return (
    skills?.map((skill) => (typeof skill === "string" ? skill : skill._id)) ||
    []
  );
};

const ProfileEdit = ({
  availableSkills,
  skillsLoading = false,
  onSave,
}: ProfileEditProps) => {
  const { user } = useUser();

  const profileUser = user as unknown as ProfileUser | null;

  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [error, setError] = useState("");

  const [isSaving, setIsSaving] = useState(false);

  // Basic Information
  const [basicInfo, setBasicInfo] = useState<BasicInformationData>({
    name: "",
    username: "",
    headline: "",
  });

  // About
  const [about, setAbout] = useState("");

  // Location
  const [location, setLocation] = useState<LocationData>({
    country: "",
    state: "",
    city: "",
  });

  // Education
  const [education, setEducation] = useState<EducationData>({
    college: "",
    degree: "",
    branch: "",
    currentYear: "",
    graduationYear: "",
    currentlyStudying: false,
  });

  // Skills
  const [skills, setSkills] = useState<SkillsData>({
    teachingSkills: [],
    learningSkills: [],
  });

  // Social Links
  const [socialLinks, setSocialLinks] = useState<SocialLinksData>({
    github: "",
    linkedin: "",
    portfolio: "",
    instagram: "",
    twitter: "",
  });

  // Initialize form from User Context
  useEffect(() => {
    if (!profileUser) return;

    setBasicInfo({
      name: profileUser.name || "",
      username: profileUser.username || "",
      headline: profileUser.headline || "",
    });

    setAbout(profileUser.bio || "");

    setLocation({
      country: profileUser.location?.country || "",
      state: profileUser.location?.state || "",
      city: profileUser.location?.city || "",
    });

    const graduationYear = String(profileUser.education?.graduationYear || "");

    setEducation({
      college: profileUser.education?.institution || "",
      degree: profileUser.education?.degree || "",
      branch: profileUser.education?.department || "",
      currentYear: "",
      graduationYear,
      currentlyStudying:
        graduationYear !== "" &&
        Number(graduationYear) >= new Date().getFullYear(),
    });

    setSkills({
      teachingSkills: getSkillIds(profileUser.skillsOffered),
      learningSkills: getSkillIds(profileUser.skillsWanted),
    });

    setSocialLinks({
      github: profileUser.socialLinks?.github || "",
      linkedin: profileUser.socialLinks?.linkedIn || "",
      portfolio: profileUser.socialLinks?.portfolio || "",
      instagram: profileUser.socialLinks?.instagram || "",
      twitter: "",
    });
  }, [user]);

  // Generic state handlers
  const handleBasicInfoChange = (
    field: keyof BasicInformationData,
    value: string,
  ) => {
    setBasicInfo((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleLocationChange = (field: keyof LocationData, value: string) => {
    setLocation((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleEducationChange = (
    field: keyof EducationData,
    value: string | boolean,
  ) => {
    setEducation((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSkillsChange = (field: keyof SkillsData, value: string[]) => {
    setSkills((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSocialChange = (field: keyof SocialLinksData, value: string) => {
    setSocialLinks((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Profile completion
  const completionFields = [
    basicInfo.name,
    basicInfo.username,
    about,
    location.country,
    location.state,
    location.city,
    education.college,
    education.degree,
    education.branch,
    education.graduationYear,
    skills.teachingSkills.length > 0,
    skills.learningSkills.length > 0,
    avatarFile || profileUser?.avatar,
  ];

  const completedFields = completionFields.filter((field) =>
    typeof field === "boolean" ? field : Boolean(field),
  ).length;

  const progress = Math.round(
    (completedFields / completionFields.length) * 100,
  );

  // Submit profile
  const handleSubmit = async () => {
    setError("");

    if (!basicInfo.name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!basicInfo.username.trim()) {
      setError("Please enter your username.");
      return;
    }

    if (skillsLoading) {
      setError("Please wait until skills finish loading.");
      return;
    }

    const payload: ProfileUpdatePayload = {
      name: basicInfo.name.trim(),
      username: basicInfo.username.trim(),
      bio: about,

      education: {
        institution: education.college,
        degree: education.degree,
        department: education.branch,
        graduationYear: education.graduationYear,
      },

      location,

      skillsOffered: skills.teachingSkills,
      skillsWanted: skills.learningSkills,

      socialLinks: {
        github: socialLinks.github,
        linkedIn: socialLinks.linkedin,
        instagram: socialLinks.instagram,
        portfolio: socialLinks.portfolio,
      },

      avatar: avatarFile,
    };

    try {
      setIsSaving(true);

      await onSave(payload);
    } catch (err) {
      console.error("Profile update error:", err);

      setError(
        err instanceof Error ? err.message : "Unable to update your profile.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  if (!profileUser) {
    return null;
  }

  return (
    <Box className="mx-auto w-full max-w-4xl p-4 sm:p-6">
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, sm: 4 },
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
        }}
      >
        <Box className="space-y-8">
          <ProfileFormHeader
            title="Edit your profile"
            description="Update your information and let the community know more about you."
            progress={progress}
          />

          <ProfileAvatar
            name={basicInfo.name}
            image={profileUser.avatar}
            onChange={setAvatarFile}
          />

          <BasicInformation
            values={basicInfo}
            onChange={handleBasicInfoChange}
          />

          <AboutSection value={about} onChange={setAbout} />

          <LocationSection values={location} onChange={handleLocationChange} />

          <EducationSection
            values={education}
            onChange={handleEducationChange}
          />

          <SkillsSection
            availableSkills={availableSkills}
            values={skills}
            onChange={handleSkillsChange}
            loading={skillsLoading}
          />

          <SocialLinksSection
            values={socialLinks}
            onChange={handleSocialChange}
          />

          {error && <Alert severity="error">{error}</Alert>}

          <ProfileFormActions
            mode="edit"
            loading={isSaving}
            onSubmit={handleSubmit}
          />
        </Box>
      </Paper>
    </Box>
  );
};

export default ProfileEdit;

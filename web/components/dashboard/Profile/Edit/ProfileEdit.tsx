"use client";

import React, { useEffect, useState } from "react";
import { Alert, Box, Paper } from "@mui/material";
import toast from "react-hot-toast";

import { useUser } from "@/context/user.context";

import getApprovedSkills, {
  SkillOption,
} from "@/services/skills/getApprovedSkills.service";

import updateProfile, {
  ProfileUpdatePayload,
} from "@/services/user/updateProfile.service";

import ProfileFormHeader from "./ProfileFormHeader";
import BasicInformation, { BasicInformationData } from "./BasicInformation";
import AboutSection from "./AboutSection";
import LocationSection, { LocationData } from "./LocationSection";
import EducationSection, { EducationData } from "./EducationSection";
import SkillsSection, { SkillsData } from "./SkillsSection";
import SocialLinksSection, { SocialLinksData } from "./SocialLinksSection";
import ProfileFormActions from "./ProfileFormActions";

const ProfileEdit = () => {
  const { user, setUser, loading: userLoading } = useUser();

  const [availableSkills, setAvailableSkills] = useState<SkillOption[]>([]);
  const [skillsLoading, setSkillsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const [basicInfo, setBasicInfo] = useState<BasicInformationData>({
    name: "",
    username: "",
    dateOfBirth: "",
  });

  const [about, setAbout] = useState("");

  const [location, setLocation] = useState<LocationData>({
    country: "",
    state: "",
    city: "",
  });

  const [education, setEducation] = useState<EducationData>({
    college: "",
    degree: "",
    branch: "",
    currentYear: "",
    graduationYear: "",
    currentlyStudying: false,
  });

  const [skills, setSkills] = useState<SkillsData>({
    teachingSkills: [],
    learningSkills: [],
  });

  const [socialLinks, setSocialLinks] = useState<SocialLinksData>({
    github: "",
    linkedin: "",
    portfolio: "",
    instagram: "",
  });

  // Convert either populated skills or plain IDs into IDs.
  const getSkillIds = (items: Array<string | { _id: string }> = []): string[] =>
    items.map((item) => (typeof item === "string" ? item : item._id));

  // Fetch approved skills.
  useEffect(() => {
    const fetchSkills = async () => {
      try {
        setSkillsLoading(true);
        const result = await getApprovedSkills();
        setAvailableSkills(result);
      } catch (err) {
        console.error("Skills fetch error:", err);
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load approved skills.",
        );
      } finally {
        setSkillsLoading(false);
      }
    };

    fetchSkills();
  }, []);

  // Populate form when user context is ready.
  useEffect(() => {
    if (!user) return;

    setBasicInfo({
      name: user.name || "",
      username: user.username || "",
      dateOfBirth: user.dateOfBirth
        ? String(user.dateOfBirth).slice(0, 10)
        : "",
    });

    setAbout(user.bio || "");

    setLocation({
      country: user.location?.country || "",
      state: user.location?.state || "",
      city: user.location?.city || "",
    });

    const graduationYear = user.education?.graduationYear;

    setEducation({
      college: user.education?.institution || "",
      degree: user.education?.degree || "",
      branch: user.education?.department || "",
      currentYear: "",
      graduationYear: graduationYear != null ? String(graduationYear) : "",
      currentlyStudying:
        graduationYear != null && graduationYear >= new Date().getFullYear(),
    });

    setSkills({
      teachingSkills: getSkillIds(user.skillsOffered || []),
      learningSkills: getSkillIds(user.skillsWanted || []),
    });

    setSocialLinks({
      github: user.socialLinks?.github || "",
      linkedin: user.socialLinks?.linkedIn || "",
      portfolio: user.socialLinks?.portfolio || "",
      instagram: user.socialLinks?.instagram || "",
    });
  }, [user]);

  const handleBasicInfoChange = (
    field: keyof BasicInformationData,
    value: string,
  ) => {
    setBasicInfo((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleLocationChange = (field: keyof LocationData, value: string) => {
    setLocation((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleEducationChange = (
    field: keyof EducationData,
    value: string | boolean,
  ) => {
    setEducation((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSkillsChange = (field: keyof SkillsData, value: string[]) => {
    setSkills((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSocialChange = (field: keyof SocialLinksData, value: string) => {
    setSocialLinks((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const completionFields = [
    basicInfo.name,
    basicInfo.username,
    basicInfo.dateOfBirth,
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
  ];

  const completedFields = completionFields.filter(Boolean).length;

  const progress = Math.round(
    (completedFields / completionFields.length) * 100,
  );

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

    const graduationYear = education.graduationYear.trim();

    const payload: ProfileUpdatePayload = {
      name: basicInfo.name.trim(),
      username: basicInfo.username.trim(),
      bio: about.trim(),
      dateOfBirth: basicInfo.dateOfBirth || null,

      education: {
        institution: education.college.trim(),
        degree: education.degree.trim(),
        department: education.branch.trim(),
        graduationYear: graduationYear ? Number(graduationYear) : null,
      },

      location: {
        city: location.city.trim(),
        state: location.state.trim(),
        country: location.country.trim(),
      },

      skillsOffered: skills.teachingSkills,
      skillsWanted: skills.learningSkills,

      socialLinks: {
        github: socialLinks.github.trim(),
        linkedIn: socialLinks.linkedin.trim(),
        instagram: socialLinks.instagram.trim(),
        portfolio: socialLinks.portfolio.trim(),
      },
    };

    try {
      setIsSaving(true);

      const updatedUser = await updateProfile(payload);

      setUser(updatedUser);

      toast.success("Profile updated successfully.");
    } catch (err) {
      console.error("Profile update error:", err);

      const message =
        err instanceof Error ? err.message : "Unable to update your profile.";

      setError(message);
      toast.error(message);
    } finally {
      setIsSaving(false);
    }
  };

  if (userLoading) {
    return <Box className="p-6">Loading your profile...</Box>;
  }

  if (!user) {
    return (
      <Box className="p-6">
        <Alert severity="error">
          Unable to load your profile. Please sign in again.
        </Alert>
      </Box>
    );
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

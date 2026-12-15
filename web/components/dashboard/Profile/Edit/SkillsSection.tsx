"use client";

import { Autocomplete, Box, Chip, TextField, Typography } from "@mui/material";

import SchoolOutlined from "@mui/icons-material/SchoolOutlined";
import PsychologyOutlined from "@mui/icons-material/PsychologyOutlined";
import LightbulbOutlined from "@mui/icons-material/LightbulbOutlined";

export interface SkillOption {
  _id: string;
  name: string;
  categoryName: string;
}

export interface SkillsData {
  teachingSkills: string[];
  learningSkills: string[];
}

interface SkillsSectionProps {
  availableSkills: SkillOption[];
  values: SkillsData;
  onChange: (field: keyof SkillsData, value: string[]) => void;
  loading?: boolean;
  error?: string;
}

const SkillsSection = ({
  availableSkills = [],
  values,
  onChange,
  loading = false,
  error,
}: SkillsSectionProps) => {
  const safeSkills = Array.isArray(availableSkills) ? availableSkills : [];

  const safeValues = {
    teachingSkills: Array.isArray(values?.teachingSkills)
      ? values.teachingSkills
      : [],
    learningSkills: Array.isArray(values?.learningSkills)
      ? values.learningSkills
      : [],
  };
  const teachingOptions = availableSkills.filter(
    (skill) => !values.teachingSkills.includes(skill._id),
  );

  const learningOptions = availableSkills.filter(
    (skill) => !values.learningSkills.includes(skill._id),
  );

  const selectedTeachingSkills = availableSkills.filter((skill) =>
    values.teachingSkills.includes(skill._id),
  );

  const selectedLearningSkills = availableSkills.filter((skill) =>
    values.learningSkills.includes(skill._id),
  );

  return (
    <Box className="w-full space-y-6">
      {/* Header */}
      <Box className="space-y-1">
        <Box className="flex items-center gap-2">
          <PsychologyOutlined color="primary" />

          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
            }}
          >
            Skills & Interests
          </Typography>
        </Box>

        <Typography variant="body2" color="text.secondary">
          Tell the community what you can teach and what you would love to
          learn.
        </Typography>
      </Box>

      {/* Teaching Skills */}
      <Box className="space-y-3 rounded-xl border border-gray-200 p-4 dark:border-gray-700">
        <Box className="flex items-center gap-2">
          <SchoolOutlined color="primary" />

          <Box>
            <Typography
              sx={{
                fontWeight: 700,
              }}
            >
              Skills I Can Teach
            </Typography>

            <Typography variant="caption" color="text.secondary">
              Share your knowledge with other learners.
            </Typography>
          </Box>
        </Box>

        <Autocomplete
          multiple
          options={teachingOptions}
          value={selectedTeachingSkills}
          loading={loading}
          disabled={loading}
          groupBy={(option) => option.categoryName}
          getOptionLabel={(option) => option.name}
          isOptionEqualToValue={(option, value) => option._id === value._id}
          filterSelectedOptions
          onChange={(_, selected) =>
            onChange(
              "teachingSkills",
              selected.map((skill) => skill._id),
            )
          }
          renderInput={(params) => (
            <TextField
              {...params}
              label="Search teaching skills"
              placeholder="e.g. React, JavaScript, UI Design"
            />
          )}
          noOptionsText={loading ? "Loading skills..." : "No skills found"}
        />

        <Box className="flex flex-wrap gap-2">
          {selectedTeachingSkills.map((skill) => (
            <Chip
              key={skill._id}
              label={skill.name}
              color="primary"
              variant="outlined"
              onDelete={() =>
                onChange(
                  "teachingSkills",
                  values.teachingSkills.filter((id) => id !== skill._id),
                )
              }
            />
          ))}
        </Box>
      </Box>

      {/* Learning Skills */}
      <Box className="space-y-3 rounded-xl border border-gray-200 p-4 dark:border-gray-700">
        <Box className="flex items-center gap-2">
          <LightbulbOutlined color="secondary" />

          <Box>
            <Typography
              sx={{
                fontWeight: 700,
              }}
            >
              Skills I Want to Learn
            </Typography>

            <Typography variant="caption" color="text.secondary">
              Discover new skills and grow together.
            </Typography>
          </Box>
        </Box>

        <Autocomplete
          multiple
          options={learningOptions}
          value={selectedLearningSkills}
          loading={loading}
          disabled={loading}
          groupBy={(option) => option.categoryName}
          getOptionLabel={(option) => option.name}
          isOptionEqualToValue={(option, value) => option._id === value._id}
          filterSelectedOptions
          onChange={(_, selected) =>
            onChange(
              "learningSkills",
              selected.map((skill) => skill._id),
            )
          }
          renderInput={(params) => (
            <TextField
              {...params}
              label="Search learning skills"
              placeholder="e.g. Python, Machine Learning, Figma"
            />
          )}
          noOptionsText={loading ? "Loading skills..." : "No skills found"}
        />

        <Box className="flex flex-wrap gap-2">
          {selectedLearningSkills.map((skill) => (
            <Chip
              key={skill._id}
              label={skill.name}
              color="secondary"
              variant="outlined"
              onDelete={() =>
                onChange(
                  "learningSkills",
                  values.learningSkills.filter((id) => id !== skill._id),
                )
              }
            />
          ))}
        </Box>
      </Box>

      {error && (
        <Typography color="error" variant="caption">
          {error}
        </Typography>
      )}

      {/* Information */}
      <Typography variant="caption" color="text.secondary">
        You can update your teaching and learning interests anytime from your
        profile settings.
      </Typography>
    </Box>
  );
};

export default SkillsSection;

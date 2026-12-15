"use client";

import { Box, TextField, Typography, InputAdornment } from "@mui/material";

import GitHub from "@mui/icons-material/GitHub";
import LinkedIn from "@mui/icons-material/LinkedIn";
import Language from "@mui/icons-material/Language";
import Instagram from "@mui/icons-material/Instagram";
import XIcon from "@mui/icons-material/X";

export interface SocialLinksData {
  github: string;
  linkedin: string;
  portfolio: string;
  instagram: string;
  twitter: string;
}

interface SocialLinksSectionProps {
  values: SocialLinksData;
  onChange: (field: keyof SocialLinksData, value: string) => void;
  errors?: Partial<Record<keyof SocialLinksData, string>>;
}

const SocialLinksSection = ({
  values,
  onChange,
  errors = {},
}: SocialLinksSectionProps) => {
  const fields: {
    name: keyof SocialLinksData;
    label: string;
    placeholder: string;
    icon: React.ReactNode;
  }[] = [
    {
      name: "github",
      label: "GitHub",
      placeholder: "https://github.com/username",
      icon: <GitHub />,
    },
    {
      name: "linkedin",
      label: "LinkedIn",
      placeholder: "https://linkedin.com/in/username",
      icon: <LinkedIn />,
    },
    {
      name: "portfolio",
      label: "Portfolio",
      placeholder: "https://yourwebsite.com",
      icon: <Language />,
    },
    {
      name: "instagram",
      label: "Instagram",
      placeholder: "https://instagram.com/username",
      icon: <Instagram />,
    },
    {
      name: "twitter",
      label: "X (Twitter)",
      placeholder: "https://x.com/username",
      icon: <XIcon />,
    },
  ];

  return (
    <Box className="w-full space-y-5">
      <Box className="space-y-1">
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
          }}
        >
          Social links
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Connect your social profiles and let others explore your work. All
          links are optional.
        </Typography>
      </Box>

      <Box className="grid grid-cols-1 gap-4">
        {fields.map((field) => (
          <TextField
            key={field.name}
            fullWidth
            label={field.label}
            placeholder={field.placeholder}
            value={values[field.name]}
            onChange={(event) => onChange(field.name, event.target.value)}
            error={!!errors[field.name]}
            helperText={errors[field.name]}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">{field.icon}</InputAdornment>
                ),
              },
            }}
          />
        ))}
      </Box>
    </Box>
  );
};

export default SocialLinksSection;

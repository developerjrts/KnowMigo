import { SocialLinks } from "@/types/user.type";
import { Box, Link, Typography } from "@mui/material";

import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";
import LanguageIcon from "@mui/icons-material/Language";
import ProfileSection from "./ProfileSection";

interface Props {
  socialLinks: SocialLinks;
}

const SocialLinksCard = ({ socialLinks }: Props) => {
  const links = [
    {
      label: "GitHub",
      url: socialLinks.github,
      icon: <GitHubIcon />,
    },
    {
      label: "LinkedIn",
      url: socialLinks.linkedIn,
      icon: <LinkedInIcon />,
    },
    {
      label: "Instagram",
      url: socialLinks.instagram,
      icon: <InstagramIcon />,
    },
    {
      label: "Portfolio",
      url: socialLinks.portfolio,
      icon: <LanguageIcon />,
    },
  ].filter((link) => Boolean(link.url?.trim()));

  return (
    <ProfileSection
      title="Social Profiles"
      subtitle="Find this user around the web"
      icon={<LanguageIcon />}
    >
      {links.length ? (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {links.map((link) => (
            <Box
              key={link.label}
              sx={{ display: "flex", alignItems: "center", gap: 1.5 }}
            >
              <Box sx={{ color: "#2563EB" }}>{link.icon}</Box>

              <Link
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                underline="hover"
                sx={{
                  color: "#334155",
                  fontWeight: 600,
                  overflowWrap: "anywhere",
                }}
              >
                {link.label}
              </Link>
            </Box>
          ))}
        </Box>
      ) : (
        <Typography variant="body2" color="text.secondary">
          No social profiles added yet.
        </Typography>
      )}
    </ProfileSection>
  );
};

export default SocialLinksCard;

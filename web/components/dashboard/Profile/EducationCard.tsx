import { Education } from "@/types/user.type";
import { Box, Typography } from "@mui/material";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import ProfileSection from "./ProfileSection";

interface Props {
  education: Education;
}

const EducationCard = ({ education }: Props) => {
  const hasEducation = Boolean(
    education.institution || education.degree || education.department,
  );

  return (
    <ProfileSection
      title="Education"
      subtitle="Academic background"
      icon={<SchoolOutlinedIcon />}
    >
      {!hasEducation ? (
        <Typography color="text.secondary" variant="body2">
          No education details added yet.
        </Typography>
      ) : (
        <Box sx={{ display: "flex", gap: 2 }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              bgcolor: "#EFF6FF",
              color: "#2563EB",
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <SchoolOutlinedIcon />
          </Box>

          <Box sx={{ minWidth: 0 }}>
            <Typography sx={{ fontWeight: 700, color: "#172554" }}>
              {education.institution || "Institution not specified"}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              {education.degree || "Degree not specified"}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              {education.department || "Department not specified"}
            </Typography>

            {education.graduationYear && (
              <Typography
                variant="caption"
                color="#2563EB"
                sx={{ fontWeight: 600 }}
              >
                Graduation: {education.graduationYear}
              </Typography>
            )}
          </Box>
        </Box>
      )}
    </ProfileSection>
  );
};

export default EducationCard;

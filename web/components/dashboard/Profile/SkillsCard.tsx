import { User } from "@/types/user.type";
import { Chip } from "@mui/material";

import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import ProfileSection from "./ProfileSection";

interface Props {
  user: User;
}

const SkillsCard = ({ user }: Props) => {
  return (
    <ProfileSection
      title="Skills & Interests"
      subtitle="What this user teaches and wants to learn"
      icon={<LightbulbOutlinedIcon />}
    >
      {/* Skills I Can Teach */}
      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 12,
          }}
        >
          <LightbulbOutlinedIcon sx={{ color: "#2563EB" }} />
          <strong style={{ color: "#172554" }}>Skills I Can Teach</strong>
        </div>

        {user.skillsOffered?.length > 0 ? (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {user.skillsOffered.map((skill) => (
              <Chip
                key={typeof skill === "string" ? skill : skill._id}
                label={typeof skill === "string" ? skill : skill.name}
                sx={{
                  bgcolor: "#EFF6FF",
                  color: "#1D4ED8",
                  fontWeight: 600,
                  borderRadius: 2,
                }}
              />
            ))}
          </div>
        ) : (
          <p style={{ color: "#64748B", fontSize: 14, margin: 0 }}>
            No skills offered yet.
          </p>
        )}
      </div>

      {/* Skills I Want to Learn */}
      <div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 12,
          }}
        >
          <SchoolOutlinedIcon sx={{ color: "#059669" }} />
          <strong style={{ color: "#172554" }}>Skills I Want to Learn</strong>
        </div>

        {user.skillsWanted?.length > 0 ? (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {user.skillsWanted.map((skill) => (
              <Chip
                key={typeof skill === "string" ? skill : skill._id}
                label={typeof skill === "string" ? skill : skill.name}
                sx={{
                  bgcolor: "#ECFDF5",
                  color: "#047857",
                  fontWeight: 600,
                  borderRadius: 2,
                }}
              />
            ))}
          </div>
        ) : (
          <p style={{ color: "#64748B", fontSize: 14, margin: 0 }}>
            No learning interests added yet.
          </p>
        )}
      </div>
    </ProfileSection>
  );
};

export default SkillsCard;

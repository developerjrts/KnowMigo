import type { User, UserSkill } from "@/types/user.type";
import { Chip } from "@mui/material";

import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";

import ProfileSection from "./ProfileSection";
import Icon from "@/components/dashboard/common/Icon";

interface Props {
  user: User;
}

const getSkillDetails = (skill: UserSkill) => {
  if (typeof skill === "string") {
    return {
      id: skill,
      name: skill,
      icon: null,
    };
  }

  return {
    id: skill._id,
    name: skill.name,
    icon: skill.icon ?? null,
  };
};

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
            {user.skillsOffered.map((skill) => {
              const details = getSkillDetails(skill);

              return (
                <Chip
                  key={details.id}
                  label={details.name}
                  icon={
                    details.icon ? (
                      <Icon name={details.icon} size={16} />
                    ) : undefined
                  }
                  sx={{
                    bgcolor: "#EFF6FF",
                    color: "#1D4ED8",
                    fontWeight: 600,
                    borderRadius: 2,
                  }}
                />
              );
            })}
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
            {user.skillsWanted.map((skill) => {
              const details = getSkillDetails(skill);

              return (
                <Chip
                  key={details.id}
                  label={details.name}
                  icon={
                    details.icon ? (
                      <Icon name={details.icon} size={16} />
                    ) : undefined
                  }
                  sx={{
                    bgcolor: "#ECFDF5",
                    color: "#047857",
                    fontWeight: 600,
                    borderRadius: 2,
                  }}
                />
              );
            })}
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

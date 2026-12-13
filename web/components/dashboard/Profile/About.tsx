import { User } from "@/types/user.type";
import { Typography } from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import ProfileSection from "./ProfileSection";

interface Props {
  user: User;
}

const AboutCard = ({ user }: Props) => {
  return (
    <ProfileSection
      title="About Me"
      subtitle="A little introduction"
      icon={<InfoOutlinedIcon />}
    >
      <Typography
        variant="body2"
        color={user.bio ? "#475569" : "text.disabled"}
        sx={{
          lineHeight: 1.9,
          whiteSpace: "pre-wrap",
          overflowWrap: "anywhere",
        }}
      >
        {user.bio || "No introduction added yet."}
      </Typography>
    </ProfileSection>
  );
};

export default AboutCard;

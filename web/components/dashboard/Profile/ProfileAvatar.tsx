import { Avatar } from "@mui/material";
import { User } from "@/types/user.type";

interface Props {
  user: User;
}

const ProfileAvatar = ({ user }: Props) => {
  return (
    <Avatar
      src={user.avatar || undefined}
      alt={user.name}
      sx={{
        width: { xs: 76, sm: 100 },
        height: { xs: 76, sm: 100 },
        border: "4px solid white",
        boxShadow: "0 4px 18px rgba(37,99,235,0.14)",
        bgcolor: "#DBEAFE",
        color: "#2563EB",
        fontSize: 32,
        fontWeight: 700,
      }}
    >
      {user.name?.charAt(0)?.toUpperCase()}
    </Avatar>
  );
};

export default ProfileAvatar;

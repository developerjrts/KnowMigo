import { User } from "@/types/user.type";
import { Avatar, Box, Button, Card, Chip, Typography } from "@mui/material";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import VerifiedIcon from "@mui/icons-material/Verified";
import { useRouter } from "next/navigation";

interface Props {
  user: User;
}

const ProfileCard = ({ user }: Props) => {
  const router = useRouter();

  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid #DBEAFE",
        borderRadius: 4,
        overflow: "hidden",
        background: "#FFFFFF",
      }}
    >
      {/* Cover */}
      <Box
        sx={{
          height: { xs: 110, sm: 150 },
          background: user.coverImage
            ? `url(${user.coverImage}) center/cover`
            : "linear-gradient(115deg, #123B70, #2563EB, #60A5FA)",
        }}
      />

      <Box sx={{ px: { xs: 2.5, sm: 4 }, pb: 3 }}>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 2,
            mt: -6,
          }}
        >
          <Avatar
            src={user.avatar || undefined}
            alt={user.name}
            sx={{
              width: 112,
              height: 112,
              border: "5px solid white",
              bgcolor: "#DBEAFE",
              color: "#2563EB",
              fontSize: 38,
              fontWeight: 700,
            }}
          >
            {user.name?.charAt(0)?.toUpperCase()}
          </Avatar>

          <Button
            variant="outlined"
            startIcon={<EditOutlinedIcon />}
            onClick={() => router.push("/profile/edit")}
            sx={{
              borderRadius: 2,
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            Edit Profile
          </Button>
        </Box>

        <div style={{ marginTop: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              flexWrap: "wrap",
            }}
          >
            <h5
              style={{
                margin: 0,
                fontSize: "1.5rem",
                fontWeight: 800,
                color: "#172554",
              }}
            >
              {user.name}
            </h5>

            {user.isVerified && <VerifiedIcon sx={{ color: "#2563EB" }} />}
          </div>

          <p
            style={{
              margin: 0,
              color: "rgba(0, 0, 0, 0.6)",
              fontSize: 14,
            }}
          >
            @{user.username}
          </p>

          <div
            style={{
              display: "flex",
              gap: 8,
              flexWrap: "wrap",
              marginTop: 12,
            }}
          >
            <Chip
              size="small"
              label={user.accountStatus}
              color={user.accountStatus === "active" ? "success" : "default"}
            />

            <Chip
              size="small"
              label={
                user.visibility === "public"
                  ? "Public Profile"
                  : "Private Profile"
              }
              variant="outlined"
            />

            <Chip size="small" label={user.role} variant="outlined" />
          </div>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 2 }}
          >
            {user.email}
          </Typography>
        </div>
      </Box>
    </Card>
  );
};

export default ProfileCard;

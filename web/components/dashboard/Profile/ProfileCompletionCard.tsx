import type { User } from "@/types/user.type";
import {
  Box,
  Button,
  Card,
  CardContent,
  LinearProgress,
  Typography,
} from "@mui/material";

import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { getProfileCompletion } from "@/utils/profile-completion";
import { useRouter } from "next/navigation";

interface Props {
  user: User;
  compact?: boolean;
  showAction?: boolean;
}

const ProfileCompletionCard = ({
  user,
  compact = false,
  showAction = true,
}: Props) => {
  const router = useRouter();
  const percentage = getProfileCompletion(user);

  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid #DBEAFE",
        borderRadius: 3,
        background: "linear-gradient(115deg, #FFFFFF, #EFF6FF)",
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
          <Box>
            <Typography sx={{ fontWeight: 750, color: "#172554" }}>
              Profile Completion
            </Typography>

            <Typography variant="caption" sx={{ color: "text.secondary" }}>
              {percentage === 100
                ? "Your profile is complete!"
                : "Complete your profile to build trust."}
            </Typography>
          </Box>

          <Typography variant="h5" sx={{ fontWeight: 800, color: "#2563EB" }}>
            {percentage}%
          </Typography>
        </Box>

        <LinearProgress
          variant="determinate"
          value={percentage}
          sx={{
            height: 9,
            borderRadius: 10,
            bgcolor: "#DBEAFE",
            "& .MuiLinearProgress-bar": {
              borderRadius: 10,
              bgcolor: "#2563EB",
            },
          }}
        />

        {!compact && percentage < 100 && (
          <Typography variant="body2" sx={{ color: "text.secondary", mt: 2 }}>
            You're making progress! Add your missing information to complete
            your profile.
          </Typography>
        )}

        {showAction && percentage < 100 && (
          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
            <Button
              size="small"
              endIcon={<ArrowForwardRoundedIcon />}
              onClick={() => router.push("/dashboard/profile/edit")}
              sx={{
                textTransform: "none",
                fontWeight: 700,
              }}
            >
              Complete Profile
            </Button>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default ProfileCompletionCard;

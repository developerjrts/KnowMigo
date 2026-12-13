import { Stats } from "@/types/user.type";
import { Box, Card, CardContent, Typography } from "@mui/material";

import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import StarBorderOutlinedIcon from "@mui/icons-material/StarBorderOutlined";
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined";

interface Props {
  stats: Stats;
}

const ProfileStatsCard = ({ stats }: Props) => {
  const items = [
    {
      label: "Completed",
      value: stats.sessionCompleted,
      icon: <EventAvailableOutlinedIcon />,
    },
    {
      label: "Sessions Taught",
      value: stats.sessionTaught,
      icon: <SchoolOutlinedIcon />,
    },
    {
      label: "Sessions Learned",
      value: stats.sessionLearned,
      icon: <MenuBookOutlinedIcon />,
    },
    {
      label: "Rating",
      value: stats.ratingCount ? stats.ratingAverage.toFixed(1) : "N/A",
      icon: <StarBorderOutlinedIcon />,
    },
    {
      label: "Total Reviews",
      value: stats.ratingCount,
      icon: <GroupsOutlinedIcon />,
    },
  ];

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "repeat(2, 1fr)",
          sm: "repeat(3, 1fr)",
          lg: "repeat(5, 1fr)",
        },
        gap: 2,
      }}
    >
      {items.map((item) => (
        <Card
          key={item.label}
          elevation={0}
          sx={{
            border: "1px solid #E2E8F0",
            borderRadius: 3,
          }}
        >
          <CardContent>
            <Box sx={{ color: "#2563EB", mb: 1 }}>
              {item.icon}
            </Box>

            <Typography variant="h4" sx={{ fontWeight: 800, color: "#172554" }}>
              {item.value}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              {item.label}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
};

export default ProfileStatsCard;

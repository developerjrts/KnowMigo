import { Location } from "@/types/user.type";
import { Box, Typography } from "@mui/material";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import ProfileSection from "./ProfileSection";

interface Props {
  location: Location;
}

const LocationCard = ({ location }: Props) => {
  const parts = [location.city, location.state, location.country].filter(
    Boolean,
  );

  return (
    <ProfileSection
      title="Location"
      subtitle="Where this user is based"
      icon={<LocationOnOutlinedIcon />}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        <LocationOnOutlinedIcon sx={{ color: "#2563EB", fontSize: 28 }} />

        <Typography sx={{ fontWeight: 600, color: "#334155" }}>
          {parts.length ? parts.join(", ") : "Location not specified"}
        </Typography>
      </Box>
    </ProfileSection>
  );
};

export default LocationCard;

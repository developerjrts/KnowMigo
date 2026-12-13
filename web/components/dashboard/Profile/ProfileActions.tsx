import { Box, Button } from "@mui/material";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";

interface Props {
  onEdit?: () => void;
}

const ProfileActions = ({ onEdit }: Props) => {
  if (!onEdit) return null;

  return (
    <Box>
      <Button
        variant="outlined"
        startIcon={<EditOutlinedIcon />}
        onClick={onEdit}
        sx={{
          borderRadius: 2,
          textTransform: "none",
          fontWeight: 600,
          px: 2.5,
        }}
      >
        Edit Profile
      </Button>
    </Box>
  );
};

export default ProfileActions;

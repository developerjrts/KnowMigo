import { Box, Chip, Stack, Typography } from "@mui/material";
import { User } from "@/types/user.type";

interface Props {
  user: User;
}

const ProfileIdentity = ({ user }: Props) => {
  return (
    <Stack spacing={1}>
      <Box>
        <Typography
          component="h1"
          variant="h4"
          color="#172554"
          sx={{
            fontWeight: 750,
            fontSize: { xs: "1.4rem", sm: "2rem" },
          }}
        >
          {user.name}
        </Typography>

        <Typography component="span" color="text.secondary" sx={{ fontSize: 14 }}>
          @{user.username}
        </Typography>
      </Box>

      <Box>
        <Chip
          label={user.accountStatus}
          size="small"
          color="primary"
          variant="outlined"
          sx={{
            fontWeight: 600,
            borderRadius: 2,
          }}
        />
      </Box>
    </Stack>
  );
};

export default ProfileIdentity;

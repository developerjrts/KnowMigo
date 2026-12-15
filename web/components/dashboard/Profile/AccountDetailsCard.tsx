import { User } from "@/types/user.type";
import { Box, Divider, Typography } from "@mui/material";

import ManageAccountsOutlinedIcon from "@mui/icons-material/ManageAccountsOutlined";
import ProfileSection from "./ProfileSection";

interface Props {
  user: User;
}

const formatDate = (date: Date | string | null | undefined) => {
  if (!date) return "Not provided";

  const parsed = typeof date === "string" ? new Date(date) : date;

  if (Number.isNaN(parsed.getTime())) return "Not available";

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

const AccountDetailsCard = ({ user }: Props) => {
  const details = [
    { label: "Email address", value: user.email },
    { label: "Date of birth", value: formatDate(user.dateOfBirth) },
    { label: "Account type", value: user.role },
    { label: "Account status", value: user.accountStatus },
    { label: "Profile visibility", value: user.visibility },
    { label: "Joined on", value: formatDate(user.createdAt) },
    { label: "Last updated", value: formatDate(user.updatedAt) },
  ];

  return (
    <ProfileSection
      title="Account Information"
      subtitle="Your account details"
      icon={<ManageAccountsOutlinedIcon />}
    >
      <Box>
        {details.map((item, index) => (
          <Box key={item.label}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 2,
                py: 1.5,
              }}
            >
              <Typography variant="body2" color="text.secondary">
                {item.label}
              </Typography>

              <Typography
                variant="body2"
                color="#334155"
                sx={{
                  overflowWrap: "anywhere",
                  fontWeight: 600,
                  textAlign: "right",
                }}
              >
                {item.value || "Not provided"}
              </Typography>
            </Box>

            {index !== details.length - 1 && <Divider />}
          </Box>
        ))}
      </Box>
    </ProfileSection>
  );
};

export default AccountDetailsCard;

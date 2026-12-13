import { ReactNode } from "react";
import { Box, Card, CardContent, Typography } from "@mui/material";

interface Props {
  title: string;
  subtitle?: string;
  icon: ReactNode;
  children: ReactNode;
  action?: ReactNode;
}

const ProfileSection = ({ title, subtitle, icon, children, action }: Props) => {
  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid #E2E8F0",
        borderRadius: 3,
        height: "100%",
        background: "#FFFFFF",
      }}
    >
      <CardContent sx={{ p: 3, "&:last-child": { pb: 3 } }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 2.5,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#2563EB",
                bgcolor: "#EFF6FF",
              }}
            >
              {icon}
            </Box>

            <Box>
              <Typography sx={{ fontWeight: 700, color: "#172554" }}>
                {title}
              </Typography>

              {subtitle && (
                <Typography variant="caption" color="text.secondary">
                  {subtitle}
                </Typography>
              )}
            </Box>
          </Box>

          {action}
        </Box>

        {children}
      </CardContent>
    </Card>
  );
};

export default ProfileSection;

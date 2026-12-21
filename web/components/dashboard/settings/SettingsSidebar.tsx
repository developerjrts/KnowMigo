"use client";

import {
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";

import PersonOutlineIcon from "@mui/icons-material/PersonOutlineOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import PaletteOutlinedIcon from "@mui/icons-material/PaletteOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";

export type SettingsSection =
  | "account"
  | "privacy"
  | "notifications"
  | "appearance"
  | "security";

interface SettingsSidebarProps {
  activeSection: SettingsSection;
  onSectionChange: (section: SettingsSection) => void;
}

const settingsItems = [
  {
    id: "account",
    label: "Account",
    description: "Your account information",
    icon: PersonOutlineIcon,
  },
  {
    id: "privacy",
    label: "Privacy",
    description: "Manage your privacy",
    icon: LockOutlinedIcon,
  },
  {
    id: "notifications",
    label: "Notifications",
    description: "Manage notifications",
    icon: NotificationsOutlinedIcon,
  },
  {
    id: "appearance",
    label: "Appearance",
    description: "Customize your experience",
    icon: PaletteOutlinedIcon,
  },
  {
    id: "security",
    label: "Security",
    description: "Account security settings",
    icon: SecurityOutlinedIcon,
  },
] as const;

const SettingsSidebar = ({
  activeSection,
  onSectionChange,
}: SettingsSidebarProps) => {
  return (
    <div className="w-full shrink-0 overflow-x-auto rounded-xl border border-gray-200 bg-white p-3 dark:border-gray-800 dark:bg-gray-900 lg:w-64">
      <Typography
        variant="subtitle2"
        className="mb-2 hidden px-3 py-2 font-semibold lg:block"
        sx={{ color: "#FFF" }}
      >
        SETTINGS
      </Typography>

      <List
        disablePadding
        className="flex min-w-max gap-1 lg:min-w-0 lg:flex-col"
      >
        {settingsItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;

          const textColor = isActive ? "#60A5FA" : "#E5E7EB";
          const secondaryColor = isActive ? "#93C5FD" : "#9CA3AF";

          return (
            <ListItemButton
              key={item.id}
              selected={isActive}
              onClick={() => onSectionChange(item.id)}
              sx={{
                minWidth: { xs: "fit-content", lg: 0 },
                borderRadius: "8px",
                padding: "12px",
                color: textColor,
                backgroundColor: isActive
                  ? "rgba(37, 99, 235, 0.16)"
                  : "transparent",
                "&:hover": {
                  backgroundColor: "rgba(37, 99, 235, 0.10)",
                },
                "&.Mui-selected": {
                  backgroundColor: "rgba(37, 99, 235, 0.16)",
                },
                "&.Mui-selected:hover": {
                  backgroundColor: "rgba(37, 99, 235, 0.22)",
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 36,
                  color: textColor,
                }}
              >
                <Icon fontSize="small" />
              </ListItemIcon>

              <ListItemText
                primary={item.label}
                secondary={item.description}
                slotProps={{
                  primary: {
                    noWrap: true,
                    sx: {
                      fontSize: 14,
                      fontWeight: isActive ? 600 : 500,
                      color: textColor,
                    },
                  },
                  secondary: {
                    noWrap: true,
                    sx: {
                      fontSize: 11,
                      color: secondaryColor,
                      display: { xs: "none", lg: "block" },
                    },
                  },
                }}
              />
            </ListItemButton>
          );
        })}
      </List>
    </div>
  );
};

export default SettingsSidebar;

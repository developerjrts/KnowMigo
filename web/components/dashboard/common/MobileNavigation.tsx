"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";

import {
  Box,
  BottomNavigation,
  BottomNavigationAction,
  Divider,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";

import {
  accountLinks,
  learningLinks,
  mainLinks,
} from "@/constants/links.constant";

const bottomLinks = [
  {
    label: "Home",
    path: "/dashboard",
    icon: DashboardIcon,
  },
  {
    label: "Students",
    path: "/dashboard/students",
    icon: PeopleAltIcon,
  },
  {
    label: "Skills",
    path: "/dashboard/skills",
    icon: AutoAwesomeIcon,
  },
  {
    label: "Requests",
    path: "/dashboard/requests",
    icon: SwapHorizIcon,
  },
];

const MobileNavigation = () => {
  const pathname = usePathname();
  const router = useRouter();

  const [moreOpen, setMoreOpen] = useState(false);

  const isActive = (path: string) =>
    pathname === path || pathname.startsWith(`${path}/`);

  const activeBottomLink = bottomLinks.find((link) => isActive(link.path));

  const handleNavigation = (path: string) => {
    setMoreOpen(false);
    router.push(path);
  };

  const renderSection = (title: string, links: typeof mainLinks) => (
    <Box className="mb-3">
      <Typography
        variant="caption"
        sx={{
          px: 2,
          py: 1,
          display: "block",
          color: "text.secondary",
          fontWeight: 700,
          letterSpacing: 1,
        }}
      >
        {title}
      </Typography>

      <List disablePadding>
        {links.map((link) => {
          const Icon = link.icon;
          const selected = isActive(link.path);

          return (
            <ListItemButton
              key={link.path}
              selected={selected}
              onClick={() => handleNavigation(link.path)}
              sx={{
                mx: 1,
                mb: 0.5,
                borderRadius: 2,
                "&.Mui-selected": {
                  bgcolor: "#EFF6FF",
                  color: "#2563EB",
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 40,
                  color: selected ? "#2563EB" : "text.secondary",
                }}
              >
                <Icon />
              </ListItemIcon>

              <ListItemText
                primary={link.title}
                slotProps={{
                  primary: {
                    sx: {
                      fontSize: 14,
                      fontWeight: selected ? 600 : 500,
                    },
                  },
                }}
              />
            </ListItemButton>
          );
        })}
      </List>
    </Box>
  );

  return (
    <>
      <Box
        sx={{
          display: { xs: "block", md: "none" },
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 1200,
          bgcolor: "background.paper",
          borderTop: "1px solid",
          borderColor: "divider",
          pb: "env(safe-area-inset-bottom)",
        }}
      >
        <BottomNavigation
          value={activeBottomLink?.path ?? "more"}
          showLabels
          sx={{
            height: 64,
            bgcolor: "background.paper",
            "& .MuiBottomNavigationAction-root": {
              minWidth: 0,
              px: 0.5,
            },
            "& .Mui-selected": {
              color: "#2563EB",
            },
          }}
        >
          {bottomLinks.map((link) => {
            const Icon = link.icon;

            return (
              <BottomNavigationAction
                key={link.path}
                label={link.label}
                value={link.path}
                icon={<Icon />}
                onClick={() => handleNavigation(link.path)}
              />
            );
          })}

          <BottomNavigationAction
            label="More"
            value="more"
            icon={<MenuRoundedIcon />}
            onClick={() => setMoreOpen(true)}
          />
        </BottomNavigation>
      </Box>

      <Drawer
        anchor="bottom"
        open={moreOpen}
        onClose={() => setMoreOpen(false)}
        slotProps={{
          paper: {
            sx: {
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              maxHeight: "80vh",
              pb: "env(safe-area-inset-bottom)",
            },
          },
        }}
      >
        <Box className="px-4 pt-4 pb-2">
          <Box
            className="mx-auto mb-4 rounded-full"
            sx={{
              width: 40,
              height: 4,
              bgcolor: "divider",
            }}
          />

          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
            }}
          >
            Navigation
          </Typography>
        </Box>

        {renderSection("MAIN", mainLinks)}

        <Divider />

        {renderSection("LEARNING", learningLinks)}

        <Divider />

        {renderSection("ACCOUNT", accountLinks)}
      </Drawer>
    </>
  );
};

export default MobileNavigation;

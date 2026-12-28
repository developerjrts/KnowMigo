"use client";

import {
  accountLinks,
  learningLinks,
  mainLinks,
} from "@/constants/links.constant";

import { Box, Card, Typography } from "@mui/material";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Sidebar = () => {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/dashboard") {
      return pathname === "/dashboard";
    }

    return pathname === path || pathname.startsWith(`${path}/`);
  };

  const renderSection = (title: string, links: typeof mainLinks) => (
    <Box sx={{ px: 2, mb: 2.5 }}>
      <Typography
        variant="caption"
        sx={{
          display: "block",
          color: "#94A3B8",
          fontWeight: 800,
          letterSpacing: "1.3px",
          fontSize: 10,
          px: 1.5,
          mb: 1.2,
        }}
      >
        {title}
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 0.6 }}>
        {links.map((link) => {
          const Icon = link.icon;
          const active = isActive(link.path);

          return (
            <Link key={link.path} href={link.path} className="no-underline">
              <Box
                sx={{
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  px: 1.5,
                  py: 1.25,
                  borderRadius: 2.5,
                  color: active ? "#2563EB" : "#64748B",
                  bgcolor: active ? "#EFF6FF" : "transparent",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    bgcolor: active ? "#EFF6FF" : "#F8FAFC",
                    color: "#2563EB",
                    transform: "translateX(2px)",
                  },
                }}
              >
                {/* Active indicator */}
                {active && (
                  <Box
                    sx={{
                      position: "absolute",
                      left: 0,
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: 3,
                      height: 22,
                      borderRadius: "0 4px 4px 0",
                      bgcolor: "#2563EB",
                    }}
                  />
                )}

                {/* Icon container */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 22,
                    height: 22,
                    flexShrink: 0,
                    color: "inherit",
                    "& svg": {
                      fontSize: 20,
                    },
                  }}
                >
                  <Icon />
                </Box>

                <Typography
                  sx={{
                    fontSize: 13.5,
                    fontWeight: active ? 700 : 500,
                    color: "inherit",
                    flex: 1,
                    lineHeight: 1.4,
                  }}
                >
                  {link.title}
                </Typography>

                {active && (
                  <Box
                    sx={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      bgcolor: "#2563EB",
                      boxShadow: "0 0 0 3px rgba(37,99,235,0.10)",
                    }}
                  />
                )}
              </Box>
            </Link>
          );
        })}
      </Box>
    </Box>
  );

  return (
    <Card
      elevation={0}
      sx={{
        width: 260,
        minWidth: 260,
        height: "100%",
        borderRadius: 0,
        bgcolor: "#FFFFFF",
        boxShadow: "none",
        overflowY: "auto",
        overflowX: "hidden",
        borderRight: "1px solid #F1F5F9",
        "&::-webkit-scrollbar": {
          width: 4,
        },
        "&::-webkit-scrollbar-thumb": {
          bgcolor: "#E2E8F0",
          borderRadius: 10,
        },
      }}
    >
      <Box
        sx={{
          height: "1px",
          bgcolor: "#F1F5F9",
          mx: 2.5,
          mb: 2.5,
        }}
      />

      {/* Navigation sections */}
      {renderSection("MAIN", mainLinks)}

      {renderSection("LEARNING", learningLinks)}

      {renderSection("ACCOUNT", accountLinks)}

      <Box sx={{ flexGrow: 1, minHeight: 16 }} />
    </Card>
  );
};

export default Sidebar;

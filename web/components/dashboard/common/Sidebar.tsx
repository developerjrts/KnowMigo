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
    <Box className="px-4 py-2">
      <Typography
        variant="caption"
        sx={{
          color: "#9CA3AF",
          fontWeight: 700,
          letterSpacing: "1.2px",
          px: 1.5,
        }}
      >
        {title}
      </Typography>

      <Box className="mt-1 flex flex-col gap-1">
        {links.map((link) => {
          const Icon = link.icon;
          const active = isActive(link.path);

          return (
            <Link key={link.path} href={link.path} className="no-underline">
              <Box
                className="flex items-center gap-3 rounded-xl px-3 py-3 transition-all duration-200"
                sx={{
                  bgcolor: active ? "#EFF6FF" : "transparent",
                  color: active ? "#2563EB" : "#64748B",
                  "&:hover": {
                    bgcolor: "#F8FAFC",
                    color: "#2563EB",
                  },
                }}
              >
                <Icon />

                <Typography
                  sx={{
                    fontSize: 14,
                    fontWeight: active ? 600 : 500,
                    color: "inherit",
                  }}
                >
                  {link.title}
                </Typography>

                {active && (
                  <Box
                    className="ml-auto rounded-full"
                    sx={{
                      width: 6,
                      height: 6,
                      bgcolor: "#2563EB",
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
      className="h-full"
      sx={{
        width: 260,
        minWidth: 260,
        borderRadius: 0,
        bgcolor: "#FFFFFF",
        boxShadow: "none",
        overflowY: "auto",
      }}
    >
      {renderSection("MAIN", mainLinks)}
      {renderSection("LEARNING", learningLinks)}
      {renderSection("ACCOUNT", accountLinks)}
    </Card>
  );
};

export default Sidebar;

"use client";

import Link from "next/link";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";

function NotFoundIllustration() {
  return (
    <Box
      component="svg"
      viewBox="0 0 600 390"
      role="img"
      aria-label="Illustration of a lost person searching for a page"
      sx={{ width: "100%", maxWidth: 560, height: "auto" }}
    >
      <defs>
        <linearGradient id="illustrationBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#DBEAFE" />
          <stop offset="100%" stopColor="#EFF6FF" />
        </linearGradient>
        <linearGradient id="blueBook" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>

      {/* Background */}
      <ellipse cx="300" cy="350" rx="205" ry="17" fill="#DBEAFE" />
      <circle cx="300" cy="180" r="150" fill="url(#illustrationBg)" />

      {/* Decorative elements */}
      <circle cx="105" cy="115" r="7" fill="#93C5FD" />
      <circle cx="477" cy="105" r="10" fill="#BFDBFE" />
      <circle cx="450" cy="260" r="5" fill="#60A5FA" />
      <path
        d="M125 190l8 16 17 3-13 12 3 17-15-8-15 8 3-17-13-12 17-3z"
        fill="#FBBF24"
      />
      <path
        d="M466 170l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z"
        fill="#60A5FA"
      />

      {/* Floating book */}
      <g transform="translate(92 250) rotate(-12)">
        <rect x="0" y="0" width="80" height="58" rx="7" fill="#1D4ED8" />
        <path d="M40 5v48" stroke="#BFDBFE" strokeWidth="2" />
        <path
          d="M12 15h20M12 23h20M48 15h20M48 23h20"
          stroke="#DBEAFE"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>

      {/* Floating graduation cap */}
      <g transform="translate(422 58) rotate(12)">
        <path d="M0 18L42 0l42 18-42 18z" fill="#1E3A8A" />
        <path d="M16 26v20c16 12 32 12 48 0V26" fill="#2563EB" />
        <path d="M84 18v27" stroke="#F59E0B" strokeWidth="3" />
        <circle cx="84" cy="47" r="4" fill="#F59E0B" />
      </g>

      {/* Main 404 sign */}
      <g transform="translate(185 95)">
        <rect x="0" y="0" width="230" height="150" rx="25" fill="#FFFFFF" />
        <rect
          x="8"
          y="8"
          width="214"
          height="134"
          rx="19"
          fill="none"
          stroke="#BFDBFE"
          strokeWidth="2"
          strokeDasharray="7 7"
        />
        <text
          x="115"
          y="98"
          textAnchor="middle"
          fontSize="78"
          fontWeight="800"
          letterSpacing="-5"
          fill="#2563EB"
        >
          404
        </text>
        <path
          d="M67 116h96"
          stroke="#93C5FD"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>

      {/* Character */}
      <g transform="translate(245 238)">
        {/* Legs */}
        <path
          d="M49 91l-5 42M91 91l13 42"
          stroke="#1E3A8A"
          strokeWidth="13"
          strokeLinecap="round"
        />
        <path
          d="M34 136h21M94 136h24"
          stroke="#172554"
          strokeWidth="10"
          strokeLinecap="round"
        />

        {/* Body */}
        <path d="M38 48Q70 28 101 48l8 51H30z" fill="url(#blueBook)" />
        <path
          d="M58 54v36"
          stroke="#BFDBFE"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Head */}
        <circle cx="70" cy="20" r="27" fill="#F3C6A5" />
        <path
          d="M44 20Q39-14 70-10Q101-8 98 23L89 9Q67 19 48 8z"
          fill="#263B5A"
        />
        <circle cx="61" cy="22" r="2.5" fill="#263B5A" />
        <circle cx="80" cy="22" r="2.5" fill="#263B5A" />
        <path
          d="M64 34q7 6 14 0"
          stroke="#B86B58"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />

        {/* Arms */}
        <path
          d="M38 57L13 83"
          stroke="#F3C6A5"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M102 57l20-20"
          stroke="#F3C6A5"
          strokeWidth="10"
          strokeLinecap="round"
        />

        {/* Magnifying glass */}
        <circle
          cx="130"
          cy="26"
          r="18"
          fill="#DBEAFE"
          stroke="#2563EB"
          strokeWidth="6"
        />
        <path
          d="M143 40l15 15"
          stroke="#2563EB"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </g>

      {/* Small plant */}
      <g transform="translate(455 295)">
        <path d="M0 25h38l-5 32H5z" fill="#60A5FA" />
        <path d="M19 26V-5" stroke="#15803D" strokeWidth="4" />
        <path d="M19 9Q-7-2 1-17Q23-14 19 9" fill="#22C55E" />
        <path d="M19 17Q45 1 40-12Q17-8 19 17" fill="#16A34A" />
      </g>
    </Box>
  );
}

export default function NotFound() {
  const COPYRIGHT_YEAR = 2026;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        position: "relative",
        background:
          "radial-gradient(circle at 50% 35%, #EFF6FF 0%, #F8FAFF 48%, #FFFFFF 100%)",
        px: 2,
        py: { xs: 6, md: 8 },
      }}
    >
      {/* Background decoration */}
      <Box
        sx={{
          position: "absolute",
          width: 280,
          height: 280,
          borderRadius: "50%",
          background: "#DBEAFE",
          opacity: 0.35,
          filter: "blur(70px)",
          top: "-100px",
          left: "-80px",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "#BFDBFE",
          opacity: 0.25,
          filter: "blur(80px)",
          bottom: "-130px",
          right: "-80px",
        }}
      />

      <Container maxWidth="md" sx={{ position: "relative", zIndex: 1 }}>
        <Stack spacing={2} sx={{ alignItems: "center", textAlign: "center" }}>
          {/* Brand */}
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Box
              sx={{
                width: 36,
                height: 36,
                display: "grid",
                placeItems: "center",
                borderRadius: "11px",
                bgcolor: "#2563EB",
                color: "#fff",
                fontWeight: 800,
                fontSize: 20,
                boxShadow: "0 5px 15px #2563EB40",
              }}
            >
              K
            </Box>
            <Typography
              sx={{
                fontWeight: 800,
                fontSize: 21,
                letterSpacing: "-0.7px",
                color: "#172554",
              }}
            >
              Know<span style={{ color: "#2563EB" }}>Migo</span>
            </Typography>
          </Stack>

          {/* Illustration */}
          <Box sx={{ width: "100%", mt: 1 }}>
            <NotFoundIllustration />
          </Box>

          {/* Content */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 1,
              mt: 1,
            }}
          >
            <Typography
              sx={{
                color: "#2563EB",
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: "2.5px",
                textTransform: "uppercase",
              }}
            >
              Lost in the learning universe?
            </Typography>

            <Typography
              component="h1"
              sx={{
                color: "#172554",
                fontWeight: 800,
                fontSize: { xs: 30, sm: 42, md: 48 },
                letterSpacing: "-1.8px",
                lineHeight: 1.15,
              }}
            >
              Oops! Page not found.
            </Typography>

            <Typography
              sx={{
                maxWidth: 440,
                color: "#64748B",
                fontSize: { xs: 14, sm: 16 },
                lineHeight: 1.8,
              }}
            >
              Looks like this page took a different learning path. Don't worry,
              there's plenty more to discover on KnowMigo.
            </Typography>
          </Box>

          {/* Actions */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            sx={{ pt: 2, width: { xs: "100%", sm: "auto" } }}
          >
            <Button
              component={Link}
              href="/"
              variant="contained"
              startIcon={<HomeRoundedIcon />}
              sx={{
                px: 3.5,
                py: 1.35,
                borderRadius: "12px",
                textTransform: "none",
                fontWeight: 700,
                fontSize: 14,
                bgcolor: "#2563EB",
                boxShadow: "0 7px 18px #2563EB35",
                "&:hover": {
                  bgcolor: "#1D4ED8",
                  boxShadow: "0 9px 22px #2563EB45",
                },
              }}
            >
              Back to Home
            </Button>

            <Button
              onClick={() => window.history.back()}
              variant="outlined"
              startIcon={<ArrowBackRoundedIcon />}
              sx={{
                px: 3.5,
                py: 1.35,
                borderRadius: "12px",
                textTransform: "none",
                fontWeight: 700,
                fontSize: 14,
                color: "#334155",
                borderColor: "#CBD5E1",
                "&:hover": {
                  bgcolor: "#EFF6FF",
                  borderColor: "#93C5FD",
                },
              }}
            >
              Go Back
            </Button>
          </Stack>

          <Typography
            sx={{
              pt: 3,
              color: "#94A3B8",
              fontSize: 12,
              fontWeight: 500,
            }}
          >
            © {COPYRIGHT_YEAR} KnowMigo. Learn. Share. Grow.
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}

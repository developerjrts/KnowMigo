import { Box, Chip, Stack, Typography } from "@mui/material";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";

const SessionsHeader = () => {
  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 4,
        p: { xs: 2.5, sm: 3.5 },
        mb: 3,
        color: "#fff",
        background:
          "linear-gradient(120deg, #123B70 0%, #1D5AA6 55%, #2563EB 100%)",
        boxShadow: "0 12px 30px rgba(37, 99, 235, 0.16)",
      }}
    >
      {/* Decorative background elements */}
      <Box
        sx={{
          position: "absolute",
          width: 220,
          height: 220,
          borderRadius: "50%",
          bgcolor: "rgba(255,255,255,0.07)",
          top: -110,
          right: -45,
        }}
      />

      <Box
        sx={{
          position: "absolute",
          width: 130,
          height: 130,
          borderRadius: "50%",
          border: "1px solid rgba(255,255,255,0.12)",
          bottom: -75,
          right: 105,
        }}
      />

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{
          position: "relative",
          zIndex: 1,
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
        }}
      >
        <Box>
          <Chip
            icon={
              <AutoAwesomeRoundedIcon
                sx={{ color: "#DBEAFE !important", fontSize: 16 }}
              />
            }
            label="YOUR LEARNING JOURNEY"
            size="small"
            sx={{
              mb: 1.5,
              height: 27,
              color: "#E0ECFF",
              bgcolor: "rgba(255,255,255,0.13)",
              border: "1px solid rgba(255,255,255,0.18)",
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: 1,
              "& .MuiChip-label": { px: 1 },
            }}
          />

          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              letterSpacing: -0.8,
              fontSize: { xs: "1.7rem", sm: "2.15rem" },
              lineHeight: 1.2,
            }}
          >
            My Sessions
          </Typography>

          <Typography
            sx={{
              mt: 1,
              maxWidth: 510,
              color: "rgba(255,255,255,0.82)",
              fontSize: { xs: 13, sm: 14 },
              lineHeight: 1.7,
            }}
          >
            Manage your learning sessions, connect with your exchange partners,
            and keep your progress moving forward.
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.2,
            px: 2,
            py: 1.5,
            borderRadius: 3,
            bgcolor: "rgba(255,255,255,0.12)",
            border: "1px solid rgba(255,255,255,0.18)",
            backdropFilter: "blur(10px)",
            flexShrink: 0,
          }}
        >
          <CalendarMonthRoundedIcon sx={{ fontSize: 25 }} />
          <Box>
            <Typography sx={{ fontSize: 12, fontWeight: 700, lineHeight: 1.3 }}>
              Learn together
            </Typography>
            <Typography sx={{ fontSize: 11, color: "rgba(255,255,255,0.75)" }}>
              One session at a time
            </Typography>
          </Box>
        </Box>
      </Stack>
    </Box>
  );
};

export default SessionsHeader;

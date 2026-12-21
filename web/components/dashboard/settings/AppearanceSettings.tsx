import { Alert, Box, Typography } from "@mui/material";
import PaletteOutlinedIcon from "@mui/icons-material/PaletteOutlined";

const AppearanceSettings = () => {
  return (
    <Box className="space-y-6 text-[#FFF]">
      <Box>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
          }}
        >
          Appearance
        </Typography>
        <Typography variant="body2" color="text.secondary" className="mt-1">
          Customize the visual experience of KnowMigo.
        </Typography>
      </Box>

      <Box className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 px-5 py-12 text-center dark:border-gray-700">
        <PaletteOutlinedIcon
          sx={{ fontSize: 42 }}
          className="mb-3 text-gray-400"
        />

        <Typography
          sx={{
            fontWeight: 600,
          }}
        >
          Appearance customization is coming soon
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          className="mt-2 max-w-sm"
        >
          Theme selection and other display preferences will be introduced in a
          future update.
        </Typography>
      </Box>

      <Alert severity="info">
        Theme preferences are not currently managed by the settings API.
      </Alert>
    </Box>
  );
};

export default AppearanceSettings;

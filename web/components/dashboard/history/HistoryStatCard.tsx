import { Box, Typography } from "@mui/material";

interface Props {
  title: string;
  value: number;
}

const HistoryStatCard = ({ title, value }: Props) => {
  return (
    <Box
      sx={{
        p: 2.5,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        bgcolor: "background.paper",
      }}
    >
      <Typography variant="body2" color="text.secondary">
        {title}
      </Typography>

      <Typography variant="h4" sx={{ mt: 1, fontWeight: 800 }}>
        {value}
      </Typography>
    </Box>
  );
};

export default HistoryStatCard;

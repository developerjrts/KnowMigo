import Box from "@mui/material/Box";

import HistoryStatCard from "./HistoryStatCard";

interface Props {
  total: number;
  completed: number;
  cancelled: number;
}

const HistoryStats = ({ total, completed, cancelled }: Props) => {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr 1fr",
          sm: "repeat(3, 1fr)",
        },
        gap: 2,
      }}
    >
      <HistoryStatCard title="Total Sessions" value={total} />
      <HistoryStatCard title="Completed" value={completed} />
      <HistoryStatCard title="Cancelled" value={cancelled} />
    </Box>
  );
};

export default HistoryStats;

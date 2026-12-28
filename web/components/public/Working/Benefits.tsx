import { Box, Card } from "@mui/material";

import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import Diversity3OutlinedIcon from "@mui/icons-material/Diversity3Outlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";

const benefits = [
  {
    title: "Accessible Learning",
    description:
      "Discover learning opportunities through peer collaboration instead of depending entirely on expensive courses.",
    icon: PaymentsOutlinedIcon,
  },
  {
    title: "Beyond Your Campus",
    description:
      "Connect with students from different colleges, departments, and academic backgrounds.",
    icon: PublicOutlinedIcon,
  },
  {
    title: "Learn Together",
    description:
      "Build meaningful connections with people who share knowledge and support each other's growth.",
    icon: Diversity3OutlinedIcon,
  },
  {
    title: "Grow Your Skills",
    description:
      "Strengthen your existing abilities while discovering new skills through practical knowledge exchange.",
    icon: TrendingUpOutlinedIcon,
  },
];

const Benefits = () => {
  return (
    <Box className="p-8 md:p-12 flex flex-col gap-5">
      <Box className="flex justify-center">
        <p className="text-blue-500 py-2 px-4 rounded-full bg-blue-500/10 font-bold">
          Why KnowMigo?
        </p>
      </Box>

      <h2 className="text-3xl md:text-5xl font-bold text-[#002550] text-center">
        More Than Just Learning
      </h2>

      <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto">
        KnowMigo is designed to make learning more collaborative, accessible,
        and connected.
      </p>

      <Box className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">
        {benefits.map((benefit) => {
          const Icon = benefit.icon;

          return (
            <Card
              key={benefit.title}
              elevation={0}
              sx={{
                border: "1px solid #e2e8f0",
                transition: "all 200ms ease",
                "&:hover": {
                  transform: "translateY(-5px)",
                  boxShadow: "0 12px 30px rgba(37, 99, 235, 0.10)",
                },
              }}
              className="p-6 rounded-xl flex flex-col gap-4"
            >
              <Box className="bg-blue-500/10 text-blue-600 p-3 rounded-xl w-fit">
                <Icon sx={{ fontSize: 30 }} />
              </Box>

              <h3 className="text-xl font-bold text-[#002550]">
                {benefit.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {benefit.description}
              </p>
            </Card>
          );
        })}
      </Box>
    </Box>
  );
};

export default Benefits;

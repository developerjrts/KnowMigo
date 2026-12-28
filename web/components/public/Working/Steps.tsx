import { Box, Card } from "@mui/material";

import PersonAddAlt1OutlinedIcon from "@mui/icons-material/PersonAddAlt1Outlined";
import PsychologyOutlinedIcon from "@mui/icons-material/PsychologyOutlined";
import HandshakeOutlinedIcon from "@mui/icons-material/HandshakeOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

const steps = [
  {
    number: "01",
    title: "Create Your Profile",
    description:
      "Sign up and introduce yourself. Add your interests, educational background, and the skills you can offer or want to learn.",
    icon: PersonAddAlt1OutlinedIcon,
  },
  {
    number: "02",
    title: "Discover Skills",
    description:
      "Explore skills and students across the community. Find people whose knowledge matches what you want to learn.",
    icon: PsychologyOutlinedIcon,
  },
  {
    number: "03",
    title: "Send an Exchange Request",
    description:
      "Connect with another student and propose a skill exchange. Discuss what you can teach and what you want to learn.",
    icon: HandshakeOutlinedIcon,
  },
  {
    number: "04",
    title: "Learn and Share",
    description:
      "Once both students agree, arrange your learning sessions, exchange knowledge, and make progress together.",
    icon: SchoolOutlinedIcon,
  },
];

const Steps = () => {
  return (
    <Box id="steps" className="p-8 md:p-12 flex flex-col gap-5 scroll-mt-8">
      <Box className="flex justify-center">
        <p className="text-blue-500 flex items-center gap-2 w-fit py-2 px-4 rounded-full bg-blue-500/10 font-bold">
          <SchoolOutlinedIcon />
          Your Learning Journey
        </p>
      </Box>

      <h2 className="text-3xl md:text-5xl font-bold text-[#002550] text-center">
        Four Steps. Endless Possibilities.
      </h2>

      <p className="text-center text-lg text-gray-600 max-w-3xl mx-auto">
        Getting started with peer-to-peer learning does not have to be
        complicated. Follow these four steps to begin your skill exchange.
      </p>

      <Box className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <Card
              key={step.number}
              elevation={0}
              sx={{
                border: "1px solid #e2e8f0",
                transition: "all 200ms ease",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: "0 12px 30px rgba(37, 99, 235, 0.10)",
                  borderColor: "#93c5fd",
                },
              }}
              className="p-6 flex flex-col gap-5 rounded-xl"
            >
              <Box className="flex justify-between items-center">
                <Box className="bg-blue-500/10 text-blue-600 p-3 rounded-xl">
                  <Icon sx={{ fontSize: 30 }} />
                </Box>

                <span className="text-3xl font-bold text-blue-100">
                  {step.number}
                </span>
              </Box>

              <Box className="flex flex-col gap-2">
                <h3 className="text-xl font-bold text-[#002550]">
                  {step.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </Box>

              {index !== steps.length - 1 && (
                <Box className="hidden lg:flex items-center text-blue-500 mt-auto">
                  <ArrowForwardRoundedIcon />
                  <span className="text-sm ml-2">Next step</span>
                </Box>
              )}
            </Card>
          );
        })}
      </Box>
    </Box>
  );
};

export default Steps;

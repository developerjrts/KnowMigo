import { Box } from "@mui/material";

import HeroSection from "./HeroSection";
import Steps from "./Steps";
import ExchangeModel from "./ExchangeModel";
import Benefits from "./Benefits";
import SubFooter from "./SubFooter";

const Working = () => {
  return (
    <Box className="flex flex-col bg-white">
      <HeroSection />
      <Steps />
      <ExchangeModel />
      <Benefits />
      <SubFooter />
    </Box>
  );
};

export default Working;

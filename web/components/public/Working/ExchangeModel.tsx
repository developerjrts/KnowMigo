import { Box, Card } from "@mui/material";

import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import SwapHorizRoundedIcon from "@mui/icons-material/SwapHorizRounded";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";

const ExchangeModel = () => {
  return (
    <Box className="bg-gradient-to-r from-blue-700 via-blue-600 to-blue-500 p-8 md:p-12 flex flex-col gap-6">
      <Box className="text-center flex flex-col gap-3">
        <p className="text-white bg-white/10 rounded-full px-4 py-2 w-fit mx-auto font-semibold">
          The Exchange Model
        </p>

        <h2 className="text-3xl md:text-5xl font-bold text-white">
          Everyone Has Something to Share.
        </h2>

        <p className="text-lg text-blue-100 max-w-3xl mx-auto">
          You do not need to be an expert in everything. You only need something
          you can teach and something you are willing to learn.
        </p>
      </Box>

      <Box className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        <Card
          elevation={0}
          className="p-6 md:p-8 rounded-xl flex flex-col gap-4"
        >
          <Box className="bg-blue-500/10 text-blue-600 p-3 rounded-xl w-fit">
            <LightbulbOutlinedIcon sx={{ fontSize: 32 }} />
          </Box>

          <h3 className="text-2xl font-bold text-[#002550]">
            What You Can Teach
          </h3>

          <p className="text-gray-600">
            Share your existing knowledge, practical experience, and skills with
            another student.
          </p>

          <Box className="flex flex-wrap gap-2">
            {[
              "Programming",
              "Graphic Design",
              "Public Speaking",
              "Editing",
            ].map((skill) => (
              <span
                key={skill}
                className="bg-blue-50 text-blue-700 px-3 py-2 rounded-lg text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </Box>
        </Card>

        <Card
          elevation={0}
          className="p-6 md:p-8 rounded-xl flex flex-col gap-4"
        >
          <Box className="bg-purple-500/10 text-purple-600 p-3 rounded-xl w-fit">
            <MenuBookOutlinedIcon sx={{ fontSize: 32 }} />
          </Box>

          <h3 className="text-2xl font-bold text-[#002550]">
            What You Want to Learn
          </h3>

          <p className="text-gray-600">
            Discover new interests, strengthen your abilities, and learn
            directly from students who have relevant experience.
          </p>

          <Box className="flex flex-wrap gap-2">
            {[
              "UI/UX Design",
              "Video Editing",
              "Data Structures",
              "Photography",
            ].map((skill) => (
              <span
                key={skill}
                className="bg-purple-50 text-purple-700 px-3 py-2 rounded-lg text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </Box>
        </Card>
      </Box>

      <Box className="flex flex-col sm:flex-row items-center justify-center gap-3 text-white mt-2">
        <GroupsOutlinedIcon sx={{ fontSize: 28 }} />

        <span className="font-semibold text-center">
          Two students. Shared knowledge. Mutual growth.
        </span>

        <SwapHorizRoundedIcon sx={{ fontSize: 30 }} />
      </Box>
    </Box>
  );
};

export default ExchangeModel;

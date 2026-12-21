"use client";

import { Box } from "@mui/material";

import StudentCard from "./StudentCard";
import type { Student } from "@/services/user/getStudents.service";

interface StudentGridProps {
  students: Student[];
  onStudentClick?: (student: Student) => void;
}

const StudentGrid = ({ students, onStudentClick }: StudentGridProps) => {
  return (
    <Box className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {students.map((student) => (
        <StudentCard
          key={student._id}
          student={student}
          onClick={onStudentClick}
        />
      ))}
    </Box>
  );
};

export default StudentGrid;

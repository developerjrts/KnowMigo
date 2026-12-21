"use client";

import {
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  Typography,
} from "@mui/material";

import Link from "next/link";

import type { Student } from "@/services/user/getStudents.service";

interface StudentCardProps {
  student: Student;
  onClick?: (student: Student) => void;
}

const StudentCard = ({ student, onClick }: StudentCardProps) => {
  return (
    <Card
      component={Link}
      href={`/dashboard/students/${student._id}`}
      className="cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
    >
      <CardContent className="flex h-full flex-col gap-4">
        {/* Student information */}
        <Box className="flex items-center gap-3">
          <Avatar
            src={student.avatar || undefined}
            alt={student.name}
            sx={{ width: 52, height: 52 }}
          >
            {student.name?.charAt(0)?.toUpperCase()}
          </Avatar>

          <Box className="min-w-0">
            <Typography
              sx={{
                fontWeight: 700,
              }}
              noWrap
            >
              {student.name}
            </Typography>

            <Typography variant="body2" color="text.secondary" noWrap>
              @{student.username}
            </Typography>
          </Box>
        </Box>

        {/* Bio */}
        {student.bio && (
          <Typography
            variant="body2"
            color="text.secondary"
            className="line-clamp-3"
          >
            {student.bio}
          </Typography>
        )}

        {/* Education */}
        {student.education?.institution && (
          <Typography variant="body2">
            {student.education.institution}
          </Typography>
        )}

        {/* Location */}
        {(student.location?.city || student.location?.state) && (
          <Typography variant="caption" color="text.secondary">
            {[student.location.city, student.location.state]
              .filter(Boolean)
              .join(", ")}
          </Typography>
        )}

        {/* Skills offered */}
        <Box className="flex flex-col gap-2">
          <Typography
            variant="caption"
            sx={{
              fontWeight: 700,
            }}
          >
            Skills offered
          </Typography>

          <Box className="flex flex-wrap gap-1">
            {student.skillsOffered?.length ? (
              student.skillsOffered
                .slice(0, 4)
                .map((skill) => (
                  <Chip
                    key={skill._id}
                    label={skill.name}
                    size="small"
                    color="primary"
                    variant="outlined"
                  />
                ))
            ) : (
              <Typography variant="caption" color="text.secondary">
                No skills listed
              </Typography>
            )}
          </Box>
        </Box>

        {/* Skills wanted */}
        <Box className="flex flex-col gap-2">
          <Typography
            variant="caption"
            sx={{
              fontWeight: 700,
            }}
          >
            Wants to learn
          </Typography>

          <Box className="flex flex-wrap gap-1">
            {student.skillsWanted?.length ? (
              student.skillsWanted
                .slice(0, 4)
                .map((skill) => (
                  <Chip
                    key={skill._id}
                    label={skill.name}
                    size="small"
                    variant="outlined"
                  />
                ))
            ) : (
              <Typography variant="caption" color="text.secondary">
                No learning interests listed
              </Typography>
            )}
          </Box>
        </Box>

        {/* Statistics */}
        <Box className="mt-auto border-t pt-3">
          <Typography variant="caption" color="text.secondary">
            {student.stats?.sessionCompleted ?? 0} sessions completed
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default StudentCard;

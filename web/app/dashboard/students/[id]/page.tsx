"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Typography,
} from "@mui/material";

import StudentProfile from "@/components/dashboard/students/StudentProfile/StudentProfile";

import { getStudentProfile } from "@/services/user/getStudentProfile.service";
import type { StudentProfileData } from "@/services/user/getStudentProfile.service";

import { useUser } from "@/context/user.context";

const StudentProfilePage = () => {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const { user: currentUser } = useUser();

  const studentId = params.id;

  const [student, setStudent] = useState<StudentProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStudentProfile = useCallback(async () => {
    if (!studentId) return;

    try {
      setLoading(true);
      setError("");

      const response = await getStudentProfile(studentId);
      setStudent(response);
    } catch (err: unknown) {
      console.error("Get student profile error:", err);

      const message =
        err instanceof Error ? err.message : "Unable to load student profile.";

      setError(message);
      setStudent(null);
    } finally {
      setLoading(false);
    }
  }, [studentId]);

  useEffect(() => {
    fetchStudentProfile();
  }, [fetchStudentProfile]);

  if (loading) {
    return (
      <Box className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
        <CircularProgress />

        <Typography variant="body2" color="text.secondary">
          Loading student profile...
        </Typography>
      </Box>
    );
  }

  if (error || !student) {
    return (
      <Box className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4">
        <Alert severity="error" className="w-full max-w-lg">
          {error || "Student profile not found."}
        </Alert>

        <Box className="flex gap-3">
          <Button variant="outlined" onClick={() => router.back()}>
            Go Back
          </Button>

          <Button variant="contained" onClick={fetchStudentProfile}>
            Try Again
          </Button>
        </Box>
      </Box>
    );
  }

  const isOwnProfile = currentUser?._id === student._id;

  return (
    <Box className="w-full p-4 md:p-6">
      <StudentProfile
        student={
          student as React.ComponentProps<typeof StudentProfile>["student"]
        }
        isOwnProfile={isOwnProfile}
      />
    </Box>
  );
};

export default StudentProfilePage;

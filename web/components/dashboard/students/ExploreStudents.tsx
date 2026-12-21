"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Typography,
} from "@mui/material";

import StudentsHeader from "./StudentsHeader";
import StudentFilters from "./StudentFilters";
import StudentGrid from "./StudentGrid";
import StudentPagination from "./StudentPagination";

import getApprovedSkills from "@/services/skills/getApprovedSkills.service";
import type { SkillOption } from "@/services/skills/getApprovedSkills.service";

import { getStudents } from "@/services/user/getStudents.service";
import type {
  Student,
  StudentPagination as StudentPaginationData,
  StudentSkillType,
} from "@/services/user/getStudents.service";

const STUDENTS_PER_PAGE = 12;

const DEFAULT_PAGINATION: StudentPaginationData = {
  total: 0,
  page: 1,
  limit: STUDENTS_PER_PAGE,
  totalPages: 0,
  hasNextPage: false,
  hasPreviousPage: false,
};

const ExploreStudents = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const queryString = searchParams.toString();

  // URL query parameters
  const search = searchParams.get("search") || "";
  const selectedSkill = searchParams.get("skill") || "";

  const rawType = searchParams.get("type") || "all";

  const type: StudentSkillType = ["all", "offered", "wanted"].includes(rawType)
    ? (rawType as StudentSkillType)
    : "all";

  const parsedPage = Number(searchParams.get("page") || 1);

  const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  // Local search input for smooth typing
  const [searchInput, setSearchInput] = useState(search);

  // Data
  const [students, setStudents] = useState<Student[]>([]);
  const [skills, setSkills] = useState<SkillOption[]>([]);

  const [pagination, setPagination] =
    useState<StudentPaginationData>(DEFAULT_PAGINATION);

  // UI states
  const [loading, setLoading] = useState(true);
  const [skillsLoading, setSkillsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  // --------------------------------------------------
  // URL UPDATE HANDLER
  // --------------------------------------------------

  const updateURL = useCallback(
    (
      updates: {
        search?: string;
        skill?: string;
        type?: StudentSkillType;
        page?: number;
      },
      history: "push" | "replace" = "push",
    ) => {
      const params = new URLSearchParams(queryString);

      if (updates.search !== undefined) {
        updates.search
          ? params.set("search", updates.search)
          : params.delete("search");
      }

      if (updates.skill !== undefined) {
        updates.skill
          ? params.set("skill", updates.skill)
          : params.delete("skill");
      }

      if (updates.type !== undefined) {
        updates.type === "all"
          ? params.delete("type")
          : params.set("type", updates.type);
      }

      if (updates.page !== undefined) {
        updates.page <= 1
          ? params.delete("page")
          : params.set("page", String(updates.page));
      }

      const query = params.toString();
      const url = query ? `${pathname}?${query}` : pathname;

      if (history === "replace") {
        router.replace(url, { scroll: false });
      } else {
        router.push(url, { scroll: false });
      }
    },
    [pathname, queryString, router],
  );

  // --------------------------------------------------
  // SYNC SEARCH WITH URL
  // --------------------------------------------------

  useEffect(() => {
    setSearchInput(search);
  }, [search]);

  // Debounce search updates
  useEffect(() => {
    if (searchInput.trim() === search) return;

    const timer = setTimeout(() => {
      updateURL(
        {
          search: searchInput.trim(),
          page: 1,
        },
        "replace",
      );
    }, 400);

    return () => clearTimeout(timer);
  }, [searchInput, search, updateURL]);

  // --------------------------------------------------
  // FETCH APPROVED SKILLS
  // --------------------------------------------------

  useEffect(() => {
    let cancelled = false;

    const fetchSkills = async () => {
      try {
        setSkillsLoading(true);

        const result = await getApprovedSkills({
          page: 1,
          limit: 100,
        });

        if (!cancelled) {
          setSkills(result.skills);
        }
      } catch (err) {
        console.error("Unable to fetch approved skills:", err);
      } finally {
        if (!cancelled) {
          setSkillsLoading(false);
        }
      }
    };

    fetchSkills();

    return () => {
      cancelled = true;
    };
  }, []);

  // --------------------------------------------------
  // FETCH STUDENTS
  // --------------------------------------------------

  useEffect(() => {
    let cancelled = false;

    const fetchStudents = async () => {
      try {
        setLoading(true);
        setError("");

        const result = await getStudents({
          search,
          skill: selectedSkill,
          type,
          page,
          limit: STUDENTS_PER_PAGE,
        });

        if (!cancelled) {
          setStudents(result.students);
          setPagination(result.pagination);
        }
      } catch (err) {
        if (!cancelled) {
          setStudents([]);

          setError(
            err instanceof Error ? err.message : "Unable to load students.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchStudents();

    return () => {
      cancelled = true;
    };
  }, [search, selectedSkill, type, page, retryCount]);

  // --------------------------------------------------
  // FILTER HANDLERS
  // --------------------------------------------------

  const handleSkillChange = useCallback(
    (skillId: string) => {
      updateURL({
        search: searchInput.trim(),
        skill: skillId,
        page: 1,
      });
    },
    [searchInput, updateURL],
  );

  const handleTypeChange = useCallback(
    (newType: StudentSkillType) => {
      updateURL({
        search: searchInput.trim(),
        type: newType,
        page: 1,
      });
    },
    [searchInput, updateURL],
  );

  const handlePageChange = useCallback(
    (newPage: number) => {
      updateURL({ page: newPage });
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [updateURL],
  );

  const handleClearFilters = () => {
    setSearchInput("");
    router.push(pathname, { scroll: false });
  };

  // --------------------------------------------------
  // DERIVED DATA
  // --------------------------------------------------

  const selectedSkillName =
    skills.find((skill) => skill._id === selectedSkill)?.name || "";

  const hasActiveFilters =
    Boolean(search) || Boolean(selectedSkill) || type !== "all";

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <Box className="flex flex-col gap-6">
      {/* Header and search */}
      <StudentsHeader search={searchInput} onSearchChange={setSearchInput} />

      {/* Filters */}
      <Card variant="outlined">
        <CardContent className="flex flex-col gap-4">
          <StudentFilters
            skills={skills}
            selectedSkill={selectedSkill}
            type={type}
            loading={skillsLoading}
            onSkillChange={handleSkillChange}
            onTypeChange={handleTypeChange}
          />

          {/* Active filters */}
          {hasActiveFilters && (
            <Box className="flex flex-wrap items-center gap-2">
              {search && (
                <Chip
                  label={`Search: ${search}`}
                  onDelete={() => {
                    setSearchInput("");
                    updateURL({
                      search: "",
                      page: 1,
                    });
                  }}
                />
              )}

              {selectedSkill && (
                <Chip
                  label={`Skill: ${selectedSkillName || "Selected skill"}`}
                  onDelete={() =>
                    updateURL({
                      skill: "",
                      page: 1,
                    })
                  }
                />
              )}

              {type !== "all" && (
                <Chip
                  label={type === "offered" ? "Offering" : "Wanting to learn"}
                  onDelete={() =>
                    updateURL({
                      type: "all",
                      page: 1,
                    })
                  }
                />
              )}

              <Button size="small" onClick={handleClearFilters}>
                Clear filters
              </Button>
            </Box>
          )}
        </CardContent>
      </Card>

      {/* Results information */}
      <Box className="flex items-center justify-between">
        <Typography variant="body2" color="text.secondary">
          {loading
            ? "Finding students..."
            : `${pagination.total} students found`}
        </Typography>

        {!loading && pagination.totalPages > 0 && (
          <Typography variant="body2" color="text.secondary">
            Page {page} of {pagination.totalPages}
          </Typography>
        )}
      </Box>

      {/* Loading */}
      {loading ? (
        <Box className="flex justify-center py-16">
          <CircularProgress />
        </Box>
      ) : error ? (
        /* Error */
        <Alert
          severity="error"
          action={
            <Button
              color="inherit"
              size="small"
              onClick={() => setRetryCount((previous) => previous + 1)}
            >
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      ) : students.length === 0 ? (
        /* Empty state */
        <Box className="rounded-xl border border-dashed p-10 text-center">
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
            }}
          >
            No students found
          </Typography>

          <Typography color="text.secondary" className="mt-2">
            Try changing your search or filters.
          </Typography>

          <Button
            variant="outlined"
            onClick={handleClearFilters}
            className="mt-4"
          >
            Clear filters
          </Button>
        </Box>
      ) : (
        /* Student results */
        <>
          <StudentGrid students={students} />

          <StudentPagination
            page={page}
            totalPages={pagination.totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </Box>
  );
};

export default ExploreStudents;

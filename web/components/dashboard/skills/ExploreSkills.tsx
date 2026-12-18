"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Typography,
} from "@mui/material";

import ExploreSkillsHeader from "@/components/dashboard/skills/ExploreSkillsHeader";
import SkillCategoryFilter from "@/components/dashboard/skills/SkillCategoryFilter";
import SkillGrid from "@/components/dashboard/skills/SkillGrid";
import SkillResultsInfo from "@/components/dashboard/skills/SkillResultsInfo";
import SkillPagination from "@/components/dashboard/skills/SkillPagination";
import SkillGridSkeleton from "@/components/dashboard/skills/SkillGridSkeleton";

import getApprovedSkills from "@/services/skills/getApprovedSkills.service";
import type {
  SkillOption,
  SkillPagination as SkillPaginationData,
} from "@/services/skills/getApprovedSkills.service";

import getSkillCategories from "@/services/skills/getSkillCategories.service";
import type { SkillCategoryOption } from "@/services/skills/getSkillCategories.service";

const SKILLS_PER_PAGE = 12;

const ExploreSkills = () => {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const [skills, setSkills] = useState<SkillOption[]>([]);
  const [categories, setCategories] = useState<SkillCategoryOption[]>([]);

  const [pagination, setPagination] = useState<SkillPaginationData>({
    total: 0,
    page: 1,
    limit: SKILLS_PER_PAGE,
    totalPages: 0,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  const [loading, setLoading] = useState(true);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [error, setError] = useState("");
  const [categoriesError, setCategoriesError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const [page, setPage] = useState(1);

  // Fetch categories once.
  useEffect(() => {
    let cancelled = false;

    const fetchCategories = async () => {
      try {
        setCategoriesLoading(true);
        setCategoriesError("");

        const result = await getSkillCategories();

        if (!cancelled) {
          setCategories(result);
        }
      } catch (err) {
        if (!cancelled) {
          setCategoriesError(
            err instanceof Error ? err.message : "Unable to load categories.",
          );
        }
      } finally {
        if (!cancelled) {
          setCategoriesLoading(false);
        }
      }
    };

    fetchCategories();

    return () => {
      cancelled = true;
    };
  }, []);

  // Fetch skills whenever search, category, or page changes.
  // Search requests are debounced to avoid unnecessary API calls.
  useEffect(() => {
    let cancelled = false;

    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");

        const result = await getApprovedSkills({
          search: search.trim(),
          category: selectedCategory,
          page,
          limit: SKILLS_PER_PAGE,
        });

        if (!cancelled) {
          setSkills(result.skills);
          setPagination(result.pagination);
        }
      } catch (err) {
        if (!cancelled) {
          setSkills([]);
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load skills. Please try again.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }, 350);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [search, selectedCategory, page, retryCount]);

  const handleSearchChange = useCallback((value: string) => {
    setSearch(value);
    setPage(1);
  }, []);

  const handleCategoryChange = useCallback((categoryId: string) => {
    setSelectedCategory(categoryId);
    setPage(1);
  }, []);

  const handlePageChange = useCallback((newPage: number) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleSkillClick = useCallback(
    (skill: SkillOption) => {
      router.push(`/dashboard/skills/${skill._id}`);
    },
    [router],
  );

  const handleRetry = () => {
    setRetryCount((previous) => previous + 1);
  };

  return (
    <Box className="flex flex-col gap-7">
      {/* Header and search */}
      <ExploreSkillsHeader
        search={search}
        onSearchChange={handleSearchChange}
      />

      {/* Category filter */}
      {categoriesError ? (
        <Alert
          severity="warning"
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
          {categoriesError}
        </Alert>
      ) : (
        <SkillCategoryFilter
          categories={categoriesLoading ? [] : categories}
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
        />
      )}

      {/* Results */}
      <Box className="flex flex-col gap-5">
        {!loading && !error && (
          <SkillResultsInfo
            total={pagination.total}
            page={pagination.page}
            limit={pagination.limit}
          />
        )}

        {error ? (
          <Alert
            severity="error"
            action={
              <Button color="inherit" size="small" onClick={handleRetry}>
                Retry
              </Button>
            }
          >
            {error}
          </Alert>
        ) : loading ? (
          <SkillGridSkeleton />
        ) : (
          <>
            <SkillGrid skills={skills} onSkillClick={handleSkillClick} />

            <SkillPagination
              page={page}
              totalPages={pagination.totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </Box>
    </Box>
  );
};

export default ExploreSkills;

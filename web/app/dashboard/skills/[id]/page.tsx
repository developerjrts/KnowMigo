"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Divider,
  Paper,
  Typography,
} from "@mui/material";

import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import CategoryRoundedIcon from "@mui/icons-material/CategoryRounded";
import LayersRoundedIcon from "@mui/icons-material/LayersRounded";
import LocalOfferRoundedIcon from "@mui/icons-material/LocalOfferRounded";

import getSkillById from "@/services/skills/getSkillById.service";
import type { SkillOption } from "@/services/skills/getApprovedSkills.service";

const SkillDetailsPage = () => {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const skillId = params.id;

  const [skill, setSkill] = useState<SkillOption | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const fetchSkill = async () => {
      try {
        setLoading(true);
        setError("");

        const result = await getSkillById(skillId);

        if (!cancelled) {
          setSkill(result);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load skill details.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    if (skillId) {
      fetchSkill();
    }

    return () => {
      cancelled = true;
    };
  }, [skillId]);

  if (loading) {
    return (
      <Box className="flex min-h-[400px] items-center justify-center">
        <CircularProgress />
      </Box>
    );
  }

  if (error || !skill) {
    return (
      <Box className="flex flex-col gap-4">
        <Button
          startIcon={<ArrowBackRoundedIcon />}
          onClick={() => router.push("/dashboard/skills")}
          sx={{ alignSelf: "flex-start" }}
        >
          Back to Explore Skills
        </Button>

        <Alert severity="error">{error || "Skill not found."}</Alert>
      </Box>
    );
  }

  return (
    <Box className="flex flex-col gap-6">
      {/* Back navigation */}
      <Button
        startIcon={<ArrowBackRoundedIcon />}
        onClick={() => router.push("/dashboard/skills")}
        sx={{ alignSelf: "flex-start" }}
      >
        Explore Skills
      </Button>

      {/* Skill heading */}
      <Paper
        variant="outlined"
        sx={{
          p: { xs: 3, md: 4 },
          borderRadius: 3,
        }}
      >
        <Box className="flex flex-col gap-5">
          <Box
            className="flex items-center justify-center"
            sx={{
              width: 64,
              height: 64,
              borderRadius: 3,
              bgcolor: "action.hover",
              color: "primary.main",
            }}
          >
            <AutoAwesomeRoundedIcon sx={{ fontSize: 32 }} />
          </Box>

          <Box className="flex flex-col gap-2">
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                overflowWrap: "anywhere",
              }}
            >
              {skill.name}
            </Typography>

            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ maxWidth: 750, lineHeight: 1.8 }}
            >
              {skill.description}
            </Typography>
          </Box>

          <Box className="flex flex-wrap gap-2">
            <Chip
              icon={<CategoryRoundedIcon />}
              label={skill.category?.name || skill.categoryName}
              color="primary"
              variant="outlined"
            />

            {skill.subCategory?.name && (
              <Chip
                icon={<LayersRoundedIcon />}
                label={skill.subCategory.name}
                variant="outlined"
              />
            )}
          </Box>
        </Box>
      </Paper>

      {/* Skill information */}
      <Box className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Tags */}
        <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
          <Box className="mb-4 flex items-center gap-2">
            <LocalOfferRoundedIcon color="primary" />

            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
              }}
            >
              Related Tags
            </Typography>
          </Box>

          {skill.tags?.length ? (
            <Box className="flex flex-wrap gap-2">
              {skill.tags.map((tag) => (
                <Chip key={tag} label={tag} size="small" variant="outlined" />
              ))}
            </Box>
          ) : (
            <Typography variant="body2" color="text.secondary">
              No tags available.
            </Typography>
          )}
        </Paper>

        {/* Aliases */}
        <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
          <Box className="mb-4 flex items-center gap-2">
            <AutoAwesomeRoundedIcon color="primary" />

            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
              }}
            >
              Also Known As
            </Typography>
          </Box>

          {skill.aliases?.length ? (
            <Box className="flex flex-wrap gap-2">
              {skill.aliases.map((alias) => (
                <Chip
                  key={alias}
                  label={alias}
                  size="small"
                  variant="outlined"
                />
              ))}
            </Box>
          ) : (
            <Typography variant="body2" color="text.secondary">
              No alternative names available.
            </Typography>
          )}
        </Paper>
      </Box>

      <Divider />

      <Box className="flex flex-col gap-2">
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
          }}
        >
          About KnowMigo
        </Typography>

        <Typography variant="body2" color="text.secondary">
          KnowMigo is a peer-to-peer learning platform where everyone can share
          their knowledge, teach others, and learn new skills through
          collaboration.
        </Typography>
      </Box>
    </Box>
  );
};

export default SkillDetailsPage;

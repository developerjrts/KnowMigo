"use client";

import { useEffect, useState } from "react";

import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";

import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";

import * as LucideIcons from "lucide-react";
import type { LucideIcon } from "lucide-react";

import getApprovedSkills from "@/services/skills/getApprovedSkills.service";

import type { SkillOption } from "@/services/skills/getApprovedSkills.service";

import type { MySkillType } from "@/services/user/mySkills.service";

interface SkillPickerDialogProps {
  open: boolean;
  type: MySkillType;
  existingSkillIds: string[];
  onClose: () => void;
  onAdd: (skill: SkillOption) => Promise<void>;
}

const icons = LucideIcons as unknown as Record<string, LucideIcon>;

const getSkillIcon = (iconName: string | null): LucideIcon => {
  if (!iconName) return LucideIcons.BookOpen;

  const componentName = iconName
    .split(/[-_\s]+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

  return icons[componentName] || LucideIcons.BookOpen;
};

const SkillPickerDialog = ({
  open,
  type,
  existingSkillIds,
  onClose,
  onAdd,
}: SkillPickerDialogProps) => {
  const [search, setSearch] = useState("");
  const [skills, setSkills] = useState<SkillOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [addingSkillId, setAddingSkillId] = useState("");

  useEffect(() => {
    if (!open) return;

    let cancelled = false;

    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");

        const result = await getApprovedSkills({
          search: search.trim(),
          page: 1,
          limit: 20,
        });

        if (!cancelled) {
          setSkills(result.skills);
        }
      } catch (err) {
        if (!cancelled) {
          setSkills([]);
          setError(
            err instanceof Error ? err.message : "Unable to load skills.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }, 300);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [open, search]);

  const handleAdd = async (skill: SkillOption) => {
    try {
      setAddingSkillId(skill._id);
      setError("");
      await onAdd(skill);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to add skill.");
    } finally {
      setAddingSkillId("");
    }
  };

  const title =
    type === "offered"
      ? "Add a skill you can teach"
      : "Add a skill you want to learn";

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      slotProps={{
        paper: {
          sx: {
            borderRadius: 3,
          },
        },
      }}
    >
      <DialogTitle className="flex items-center justify-between gap-3">
        <Box>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
            }}
          >
            {title}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Search and select from approved skills.
          </Typography>
        </Box>

        <IconButton onClick={onClose} aria-label="Close dialog">
          <CloseRoundedIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent className="flex flex-col gap-4">
        <TextField
          fullWidth
          autoFocus
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search skills..."
          aria-label="Search approved skills"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRoundedIcon />
                </InputAdornment>
              ),
            },
          }}
        />

        {error && <Alert severity="error">{error}</Alert>}

        <Box className="flex flex-col gap-2">
          {loading ? (
            <Box className="flex justify-center py-8">
              <CircularProgress size={28} />
            </Box>
          ) : skills.length === 0 ? (
            <Box className="py-8 text-center">
              <Typography
                sx={{
                  fontWeight: 600,
                }}
              >
                No skills found
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Try searching with a different keyword.
              </Typography>
            </Box>
          ) : (
            skills.map((skill) => {
              const Icon = getSkillIcon(skill.icon);
              const alreadyAdded = existingSkillIds.includes(skill._id);
              const isAdding = addingSkillId === skill._id;

              return (
                <Box
                  key={skill._id}
                  className="flex items-center gap-3 rounded-xl border p-3"
                  sx={{
                    borderColor: "divider",
                    "&:hover": {
                      bgcolor: "action.hover",
                    },
                  }}
                >
                  <Box
                    className="flex shrink-0 items-center justify-center rounded-lg"
                    sx={{
                      width: 42,
                      height: 42,
                      bgcolor: "action.hover",
                      color: "primary.main",
                    }}
                  >
                    <Icon size={21} />
                  </Box>

                  <Box className="min-w-0 flex-1">
                    <Typography
                      sx={{
                        fontWeight: 600,
                      }}
                      noWrap
                    >
                      {skill.name}
                    </Typography>

                    <Typography variant="caption" color="text.secondary" noWrap>
                      {skill.categoryName}
                      {skill.subCategory?.name
                        ? ` • ${skill.subCategory.name}`
                        : ""}
                    </Typography>
                  </Box>

                  <Button
                    size="small"
                    variant={alreadyAdded ? "outlined" : "contained"}
                    disabled={alreadyAdded || isAdding}
                    startIcon={
                      alreadyAdded ? (
                        <CheckRoundedIcon />
                      ) : isAdding ? (
                        <CircularProgress size={15} />
                      ) : (
                        <AddRoundedIcon />
                      )
                    }
                    onClick={() => handleAdd(skill)}
                    sx={{
                      minWidth: 90,
                      borderRadius: 2,
                      textTransform: "none",
                    }}
                  >
                    {alreadyAdded ? "Added" : "Add"}
                  </Button>
                </Box>
              );
            })
          )}
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default SkillPickerDialog;

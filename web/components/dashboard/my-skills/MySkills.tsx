"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";

import AddRoundedIcon from "@mui/icons-material/AddRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import MenuBookRoundedIcon from "@mui/icons-material/MenuBookRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";

import MySkillCard from "./MySkillCard";
import SkillPickerDialog from "./SkillPickerDialog";

import {
  addMySkill,
  getMySkills,
  removeMySkill,
  type MySkill,
  type MySkillType,
  type MySkillsData,
} from "@/services/user/mySkills.service";

import type { SkillOption } from "@/services/skills/getApprovedSkills.service";

const MySkills = () => {
  const [skills, setSkills] = useState<MySkillsData>({
    offered: [],
    wanted: [],
  });

  const [activeTab, setActiveTab] = useState<MySkillType>("offered");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerType, setPickerType] = useState<MySkillType>("offered");

  const [removeTarget, setRemoveTarget] = useState<{
    skill: MySkill;
    type: MySkillType;
  } | null>(null);

  const [removing, setRemoving] = useState(false);
  const [actionError, setActionError] = useState("");

  // Fetch user's skills
  const fetchSkills = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getMySkills();
      setSkills(response);
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to load your skills.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSkills();
  }, [fetchSkills]);

  // Open skill picker
  const openPicker = (type: MySkillType) => {
    setPickerType(type);
    setPickerOpen(true);
  };

  // Add skill
  const handleAddSkill = async (skill: SkillOption) => {
    const updatedSkills = await addMySkill(skill._id, pickerType);

    setSkills(updatedSkills);
  };

  // Remove skill
  const handleRemoveSkill = async () => {
    if (!removeTarget) return;

    try {
      setRemoving(true);
      setActionError("");

      const updatedSkills = await removeMySkill(
        removeTarget.skill._id,
        removeTarget.type,
      );

      setSkills(updatedSkills);
      setRemoveTarget(null);
    } catch (err: any) {
      setActionError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to remove this skill.",
      );
    } finally {
      setRemoving(false);
    }
  };

  const currentSkills = skills[activeTab];

  const existingSkillIds = currentSkills.map((skill) => skill._id);

  const isOffered = activeTab === "offered";

  return (
    <Box className="space-y-6">
      {/* Header */}
      <Box className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <Box>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 800,
            }}
          >
            My Skills
          </Typography>

          <Typography variant="body2" color="text.secondary" className="mt-1">
            Manage the skills you can teach and the skills you want to learn.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddRoundedIcon />}
          onClick={() => openPicker(activeTab)}
          sx={{ borderRadius: 2, alignSelf: "flex-start" }}
        >
          Add Skill
        </Button>
      </Box>

      {/* Skill Type Tabs */}
      <Box className="rounded-xl border border-gray-200 bg-white p-2">
        <Tabs
          value={activeTab}
          onChange={(_, value) => setActiveTab(value)}
          variant="fullWidth"
        >
          <Tab
            value="offered"
            icon={<SchoolRoundedIcon />}
            iconPosition="start"
            label={`I Can Teach (${skills.offered.length})`}
          />

          <Tab
            value="wanted"
            icon={<MenuBookRoundedIcon />}
            iconPosition="start"
            label={`I Want to Learn (${skills.wanted.length})`}
          />
        </Tabs>
      </Box>

      {/* Errors */}
      {error && (
        <Alert
          severity="error"
          action={
            <Button
              color="inherit"
              size="small"
              startIcon={<RefreshRoundedIcon />}
              onClick={fetchSkills}
            >
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      )}

      {actionError && (
        <Alert severity="error" onClose={() => setActionError("")}>
          {actionError}
        </Alert>
      )}

      {/* Skills Content */}
      {loading ? (
        <Box className="flex min-h-[250px] items-center justify-center">
          <CircularProgress />
        </Box>
      ) : !error && currentSkills.length === 0 ? (
        <Box className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 px-6 text-center">
          <Box
            className="mb-4 flex items-center justify-center rounded-full"
            sx={{
              width: 64,
              height: 64,
              bgcolor: "action.hover",
              color: "primary.main",
            }}
          >
            {isOffered ? (
              <SchoolRoundedIcon fontSize="large" />
            ) : (
              <MenuBookRoundedIcon fontSize="large" />
            )}
          </Box>

          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
            }}
          >
            {isOffered
              ? "You haven't added any teaching skills"
              : "You haven't added any learning goals"}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            className="mt-2 max-w-md"
          >
            {isOffered
              ? "Add skills you're confident teaching to help other students learn."
              : "Add skills you want to learn and discover students who can teach them."}
          </Typography>

          <Button
            variant="contained"
            startIcon={<AddRoundedIcon />}
            onClick={() => openPicker(activeTab)}
            sx={{ mt: 3, borderRadius: 2 }}
          >
            Add Your First Skill
          </Button>
        </Box>
      ) : (
        !error && (
          <Box className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {currentSkills.map((skill) => (
              <MySkillCard
                key={skill._id}
                skill={skill}
                onRemove={(selectedSkill) =>
                  setRemoveTarget({
                    skill: selectedSkill,
                    type: activeTab,
                  })
                }
                removing={removing && removeTarget?.skill._id === skill._id}
              />
            ))}
          </Box>
        )
      )}

      {/* Add Skill Dialog */}
      <SkillPickerDialog
        open={pickerOpen}
        type={pickerType}
        existingSkillIds={existingSkillIds}
        onClose={() => setPickerOpen(false)}
        onAdd={handleAddSkill}
      />

      {/* Remove Confirmation */}
      <Dialog
        open={Boolean(removeTarget)}
        onClose={() => !removing && setRemoveTarget(null)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle
          sx={{
            fontWeight: 700,
          }}
        >
          Remove Skill?
        </DialogTitle>

        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Are you sure you want to remove{" "}
            <strong>{removeTarget?.skill.name}</strong> from your{" "}
            {removeTarget?.type === "offered"
              ? "teaching skills"
              : "learning goals"}
            ?
          </Typography>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button
            color="inherit"
            disabled={removing}
            onClick={() => setRemoveTarget(null)}
          >
            Cancel
          </Button>

          <Button
            color="error"
            variant="contained"
            disabled={removing}
            onClick={handleRemoveSkill}
          >
            {removing ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              "Remove"
            )}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MySkills;

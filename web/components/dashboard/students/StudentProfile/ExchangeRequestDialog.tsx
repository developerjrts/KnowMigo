"use client";

import { useEffect, useState } from "react";

import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";

import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import SwapHorizRoundedIcon from "@mui/icons-material/SwapHorizRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import MenuBookRoundedIcon from "@mui/icons-material/MenuBookRounded";

import { getMySkills } from "@/services/user/mySkills.service";
import createExchangeRequest from "@/services/exchangeRequest/createExchangeRequest.service";

import type { MySkill } from "@/services/user/mySkills.service";

interface ExchangeSkill {
  _id: string;
  name: string;
  slug: string;
  icon?: string | null;
}

interface ExchangeRequestDialogProps {
  open: boolean;
  recipientId: string;
  recipientName: string;
  recipientSkills: ExchangeSkill[];
  onClose: () => void;
  onSuccess?: () => void;
}

const ExchangeRequestDialog = ({
  open,
  recipientId,
  recipientName,
  recipientSkills,
  onClose,
  onSuccess,
}: ExchangeRequestDialogProps) => {
  const [mySkills, setMySkills] = useState<MySkill[]>([]);

  const [skillToLearn, setSkillToLearn] = useState("");
  const [skillOffered, setSkillOffered] = useState("");
  const [message, setMessage] = useState("");

  const [loadingSkills, setLoadingSkills] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!open) return;

    let cancelled = false;

    const fetchMySkills = async () => {
      try {
        setLoadingSkills(true);
        setError("");
        setSuccess("");

        const response = await getMySkills();

        if (!cancelled) {
          setMySkills(response.offered ?? []);
        }
      } catch (err) {
        if (!cancelled) {
          setMySkills([]);

          setError(
            err instanceof Error
              ? err.message
              : "Unable to load your offered skills.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoadingSkills(false);
        }
      }
    };

    fetchMySkills();

    return () => {
      cancelled = true;
    };
  }, [open]);

  const resetForm = () => {
    setSkillToLearn("");
    setSkillOffered("");
    setMessage("");
    setError("");
    setSuccess("");
  };

  const handleClose = () => {
    if (submitting) return;

    resetForm();
    onClose();
  };

  const handleSubmit = async () => {
    setError("");
    setSuccess("");

    if (!skillToLearn) {
      setError("Please select a skill you want to learn.");
      return;
    }

    if (!skillOffered) {
      setError("Please select a skill you can offer.");
      return;
    }

    if (skillToLearn === skillOffered) {
      setError("Choose different skills for learning and offering.");
      return;
    }

    try {
      setSubmitting(true);

      await createExchangeRequest({
        recipientId,
        skillToLearn,
        skillOffered,
        message: message.trim(),
      });

      setSuccess("Your exchange request has been sent.");

      resetForm();
      onSuccess?.();

      // Close after successful submission.
      onClose();
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to send exchange request.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const hasRecipientSkills = recipientSkills.length > 0;
  const hasMySkills = mySkills.length > 0;

  return (
    <Dialog
      open={open}
      onClose={handleClose}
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
      <DialogTitle className="flex items-start justify-between gap-3">
        <Box className="min-w-0">
          <Typography
            variant="h6"
            sx={{
              fontWeight: 800,
            }}
          >
            Request Skill Exchange
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Exchange knowledge with {recipientName}.
          </Typography>
        </Box>

        <Button
          onClick={handleClose}
          disabled={submitting}
          color="inherit"
          size="small"
          sx={{
            minWidth: 40,
            p: 1,
          }}
        >
          <CloseRoundedIcon />
        </Button>
      </DialogTitle>

      <DialogContent className="flex flex-col gap-5">
        <Box
          className="rounded-xl p-4"
          sx={{
            bgcolor: "action.hover",
          }}
        >
          <Box className="flex items-center gap-2">
            <SwapHorizRoundedIcon color="primary" />

            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: 700,
              }}
            >
              How the exchange works
            </Typography>
          </Box>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Choose one skill {recipientName} can teach and one skill you can
            teach in return.
          </Typography>
        </Box>

        {error && <Alert severity="error">{error}</Alert>}

        {!hasRecipientSkills && (
          <Alert severity="info">
            This student has not added any offered skills yet.
          </Alert>
        )}

        {!loadingSkills && !hasMySkills && (
          <Alert severity="warning">
            You haven't added any offered skills to your profile. Add a skill
            under My Skills before sending an exchange request.
          </Alert>
        )}

        <Box className="flex flex-col gap-2">
          <Box className="flex items-center gap-2">
            <MenuBookRoundedIcon color="primary" />

            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 700,
              }}
            >
              I want to learn
            </Typography>
          </Box>

          <Typography variant="body2" color="text.secondary">
            Select a skill that {recipientName} can teach.
          </Typography>

          <FormControl fullWidth disabled={!hasRecipientSkills}>
            <InputLabel id="skill-to-learn-label">Skill to learn</InputLabel>

            <Select
              labelId="skill-to-learn-label"
              value={skillToLearn}
              label="Skill to learn"
              onChange={(event) => setSkillToLearn(event.target.value)}
            >
              {recipientSkills.map((skill) => (
                <MenuItem key={skill._id} value={skill._id}>
                  {skill.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        <Box className="flex flex-col gap-2">
          <Box className="flex items-center gap-2">
            <SchoolRoundedIcon color="primary" />

            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 700,
              }}
            >
              I can teach
            </Typography>
          </Box>

          <Typography variant="body2" color="text.secondary">
            Select one of your own offered skills.
          </Typography>

          {loadingSkills ? (
            <Box className="flex justify-center py-3">
              <CircularProgress size={24} />
            </Box>
          ) : (
            <FormControl fullWidth disabled={!hasMySkills}>
              <InputLabel id="skill-offered-label">Skill you offer</InputLabel>

              <Select
                labelId="skill-offered-label"
                value={skillOffered}
                label="Skill you offer"
                onChange={(event) => setSkillOffered(event.target.value)}
              >
                {mySkills.map((skill) => (
                  <MenuItem key={skill._id} value={skill._id}>
                    {skill.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
        </Box>

        <Box className="flex flex-col gap-2">
          <Box className="flex items-center justify-between gap-2">
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 700,
              }}
            >
              Add a message
            </Typography>

            <Typography variant="caption" color="text.secondary">
              {message.length}/500
            </Typography>
          </Box>

          <TextField
            fullWidth
            multiline
            minRows={3}
            maxRows={5}
            placeholder="Introduce yourself and explain what you'd like to learn..."
            value={message}
            onChange={(event) => setMessage(event.target.value.slice(0, 500))}
            slotProps={{
              htmlInput: {
                maxLength: 500,
              },
            }}
          />

          <Typography variant="caption" color="text.secondary">
            This message is optional.
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions className="px-6 pb-5">
        <Button color="inherit" onClick={handleClose} disabled={submitting}>
          Cancel
        </Button>

        <Button
          variant="contained"
          startIcon={
            submitting ? (
              <CircularProgress size={17} color="inherit" />
            ) : (
              <SwapHorizRoundedIcon />
            )
          }
          onClick={handleSubmit}
          disabled={
            submitting || loadingSkills || !hasMySkills || !hasRecipientSkills
          }
          sx={{
            borderRadius: 2,
            textTransform: "none",
            px: 2.5,
          }}
        >
          {submitting ? "Sending..." : "Send Request"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ExchangeRequestDialog;

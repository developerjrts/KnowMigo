"use client";

import { useState } from "react";

import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Stack,
  TextField,
} from "@mui/material";

import type { ExchangeRequest } from "@/types/exchangeRequest.type";
import type { CreateSessionPayload } from "@/types/session.type";

interface Props {
  open: boolean;
  requests: ExchangeRequest[];
  loading: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateSessionPayload) => Promise<void>;
}

const ScheduleSessionDialog = ({
  open,
  requests,
  loading,
  onClose,
  onSubmit,
}: Props) => {
  const [requestId, setRequestId] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");
  const [duration, setDuration] = useState(60);
  const [meetingLink, setMeetingLink] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setError("");

    if (!requestId || !scheduledAt) {
      setError("Select an exchange and session date.");
      return;
    }

    if (new Date(scheduledAt).getTime() <= Date.now()) {
      setError("Please select a future date and time.");
      return;
    }

    try {
      await onSubmit({
        exchangeRequestId: requestId,
        scheduledAt: new Date(scheduledAt).toISOString(),
        duration,
        meetingLink,
        notes,
      });

      setRequestId("");
      setScheduledAt("");
      setDuration(60);
      setMeetingLink("");
      setNotes("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to schedule session.",
      );
    }
  };

  return (
    <Dialog
      open={open}
      onClose={loading ? undefined : onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle
        sx={{
          fontWeight: 800,
        }}
      >
        Schedule Learning Session
      </DialogTitle>

      <DialogContent>
        <Stack spacing={2} sx={{ pt: 1 }}>
          {error && <Alert severity="error">{error}</Alert>}

          <TextField
            select
            fullWidth
            label="Accepted Exchange Request"
            value={requestId}
            onChange={(e) => setRequestId(e.target.value)}
          >
            {requests.map((request) => (
              <MenuItem key={request._id} value={request._id}>
                {request.skillToLearn.name} ↔ {request.skillOffered.name}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            fullWidth
            type="datetime-local"
            label="Session Date and Time"
            value={scheduledAt}
            onChange={(e) => setScheduledAt(e.target.value)}
            slotProps={{
              inputLabel: { shrink: true },
              htmlInput: {
                min: new Date(Date.now() + 60000).toISOString().slice(0, 16),
              },
            }}
          />

          <TextField
            select
            fullWidth
            label="Duration"
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
          >
            {[30, 45, 60, 90, 120, 180, 240].map((value) => (
              <MenuItem key={value} value={value}>
                {value} minutes
              </MenuItem>
            ))}
          </TextField>

          <TextField
            fullWidth
            label="Meeting Link (Optional)"
            placeholder="https://meet.google.com/..."
            value={meetingLink}
            onChange={(e) => setMeetingLink(e.target.value)}
          />

          <TextField
            fullWidth
            multiline
            rows={3}
            label="Session Notes"
            placeholder="What will you learn during this session?"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        <Button onClick={onClose} disabled={loading} color="inherit">
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={loading || requests.length === 0}
        >
          Schedule Session
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ScheduleSessionDialog;

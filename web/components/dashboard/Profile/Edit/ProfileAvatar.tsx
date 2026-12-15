"use client";

import { useRef, useState } from "react";
import { Avatar, Box, Button, IconButton, Typography } from "@mui/material";

import CameraAltIcon from "@mui/icons-material/CameraAlt";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import DeleteIcon from "@mui/icons-material/Delete";
import PersonIcon from "@mui/icons-material/Person";

interface ProfileAvatarProps {
  name?: string;
  image?: string;
  onChange: (file: File | null) => void;
  maxSizeMB?: number;
}

const ProfileAvatar = ({
  name = "",
  image,
  onChange,
  maxSizeMB = 5,
}: ProfileAvatarProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const [preview, setPreview] = useState<string | undefined>(image);
  const [error, setError] = useState("");

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setError("");

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      event.target.value = "";
      return;
    }

    if (file.size > maxSizeMB * 1024 * 1024) {
      setError(`Image size must be less than ${maxSizeMB}MB.`);
      event.target.value = "";
      return;
    }

    const objectUrl = URL.createObjectURL(file);

    setPreview((previous) => {
      if (previous?.startsWith("blob:")) {
        URL.revokeObjectURL(previous);
      }

      return objectUrl;
    });

    onChange(file);
  };

  const handleRemove = () => {
    setPreview((previous) => {
      if (previous?.startsWith("blob:")) {
        URL.revokeObjectURL(previous);
      }

      return undefined;
    });

    onChange(null);

    if (inputRef.current) {
      inputRef.current.value = "";
    }

    setError("");
  };

  return (
    <Box className="flex flex-col items-center gap-3 py-5">
      <Box className="group relative">
        <Avatar
          src={preview}
          alt={name || "Profile picture"}
          className="h-28 w-28 border-4 border-white shadow-md dark:border-gray-800"
          sx={{
            bgcolor: "primary.main",
            fontSize: 32,
            fontWeight: 700,
          }}
        >
          {initials || <PersonIcon />}
        </Avatar>

        <IconButton
          onClick={() => inputRef.current?.click()}
          className="absolute bottom-0 right-0 bg-blue-600 text-white shadow-md hover:bg-blue-700"
          size="small"
          aria-label="Upload profile picture"
        >
          <CameraAltIcon />
        </IconButton>
      </Box>

      <Box className="text-center space-y-1">
        <Typography
          sx={{
            fontWeight: 700,
          }}
        >
          Profile picture
        </Typography>

        <Typography variant="caption" color="text.secondary">
          Upload a professional picture (JPG, PNG or WebP). Maximum {maxSizeMB}
          MB.
        </Typography>
      </Box>

      <Box className="flex flex-wrap justify-center gap-2">
        <Button
          size="small"
          variant="outlined"
          startIcon={<CloudUploadOutlinedIcon />}
          onClick={() => inputRef.current?.click()}
        >
          {preview ? "Change photo" : "Upload photo"}
        </Button>

        {preview && (
          <Button
            size="small"
            color="error"
            variant="text"
            startIcon={<DeleteIcon />}
            onClick={handleRemove}
          >
            Remove
          </Button>
        )}
      </Box>

      {error && (
        <Typography color="error" variant="caption">
          {error}
        </Typography>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        hidden
        onChange={handleUpload}
      />
    </Box>
  );
};

export default ProfileAvatar;

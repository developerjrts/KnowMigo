"use client";

import { useEffect, useRef, useState } from "react";

import {
  Avatar,
  Box,
  CircularProgress,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";

import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import ForumRoundedIcon from "@mui/icons-material/ForumRounded";

import type { ExchangeRequestUser } from "@/types/exchangeRequest.type";
import type { ChatMessage } from "@/types/message.type";

interface Props {
  partner: ExchangeRequestUser | null;
  messages: ChatMessage[];
  currentUserId: string;
  loading: boolean;
  sending: boolean;
  onSend: (content: string) => Promise<void>;
  onBack?: () => void;
}

const formatMessageTime = (value: string) => {
  const date = new Date(value);

  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const ChatWindow = ({
  partner,
  messages,
  currentUserId,
  loading,
  sending,
  onSend,
  onBack,
}: Props) => {
  const [content, setContent] = useState("");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmed = content.trim();

    if (!trimmed || sending) return;

    try {
      await onSend(trimmed);
      setContent("");
    } catch {}
  };

  if (!partner) {
    return (
      <Box
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          p: 3,
          width: "100%",
        }}
      >
        <ForumRoundedIcon
          sx={{ fontSize: 55, color: "text.disabled", mb: 2 }}
        />

        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          Your messages
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Select a conversation to start chatting.
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        minWidth: 0,
        minHeight: 0,
        flex: 1,
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.paper",
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      {/* Chat header */}
      <Box
        sx={{
          px: 2,
          py: 1.5,
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        {onBack && (
          <IconButton onClick={onBack} size="small">
            <ArrowBackRoundedIcon />
          </IconButton>
        )}

        <Avatar src={partner.avatar || undefined}>
          {partner.name?.charAt(0)?.toUpperCase()}
        </Avatar>

        <Box>
          <Typography
            sx={{
              fontWeight: 700,
            }}
          >
            {partner.name}
          </Typography>

          <Typography variant="caption" color="text.secondary">
            @{partner.username}
          </Typography>
        </Box>
      </Box>

      {/* Messages */}
      <Box
        sx={{
          flex: 1,
          minHeight: 0,
          overflowY: "auto",
          p: { xs: 2, sm: 3 },
          display: "flex",
          flexDirection: "column",
          gap: 1.5,
          bgcolor: "#F8FAFC",
        }}
      >
        {loading ? (
          <Box
            sx={{
              flex: 1,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <CircularProgress size={28} />
          </Box>
        ) : messages.length === 0 ? (
          <Box
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <ForumRoundedIcon
              sx={{ fontSize: 42, color: "text.disabled", mb: 1 }}
            />

            <Typography
              sx={{
                fontWeight: 700,
              }}
            >
              Start the conversation
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Send a message to your learning partner.
            </Typography>
          </Box>
        ) : (
          messages.map((message) => {
            const isMine = message.sender._id === currentUserId;

            return (
              <Box
                key={message._id}
                sx={{
                  alignSelf: isMine ? "flex-end" : "flex-start",
                  maxWidth: { xs: "88%", sm: "72%" },
                }}
              >
                <Box
                  sx={{
                    px: 2,
                    py: 1.25,
                    borderRadius: 2.5,
                    borderTopRightRadius: isMine ? 0 : 2.5,
                    borderTopLeftRadius: isMine ? 2.5 : 0,
                    bgcolor: isMine ? "#2563EB" : "#FFFFFF",
                    color: isMine ? "#FFFFFF" : "text.primary",
                    boxShadow: "0 1px 3px rgba(15,23,42,0.07)",
                    overflowWrap: "anywhere",
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{ whiteSpace: "pre-wrap", lineHeight: 1.6 }}
                  >
                    {message.content}
                  </Typography>

                  <Typography
                    variant="caption"
                    sx={{
                      display: "block",
                      textAlign: "right",
                      mt: 0.5,
                      opacity: 0.7,
                      fontSize: 10,
                    }}
                  >
                    {formatMessageTime(message.createdAt)}
                    {isMine && message.readAt ? " · Read" : ""}
                  </Typography>
                </Box>
              </Box>
            );
          })
        )}

        <div ref={bottomRef} />
      </Box>

      {/* Composer */}
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          p: 1.5,
          display: "flex",
          gap: 1,
          alignItems: "center",
          borderTop: "1px solid",
          borderColor: "divider",
        }}
      >
        <TextField
          fullWidth
          size="small"
          placeholder="Write a message..."
          value={content}
          onChange={(event) => setContent(event.target.value)}
          multiline
          maxRows={4}
          slotProps={{ htmlInput: { maxLength: 2000 } }}
          disabled={sending}
        />

        <IconButton
          type="submit"
          color="primary"
          disabled={!content.trim() || sending}
          sx={{
            width: 42,
            height: 42,
            bgcolor: "#2563EB",
            color: "#FFFFFF",
            "&:hover": { bgcolor: "#1D4ED8" },
            "&.Mui-disabled": {
              bgcolor: "action.disabledBackground",
              color: "action.disabled",
            },
          }}
        >
          {sending ? (
            <CircularProgress size={19} color="inherit" />
          ) : (
            <SendRoundedIcon />
          )}
        </IconButton>
      </Box>
    </Box>
  );
};

export default ChatWindow;

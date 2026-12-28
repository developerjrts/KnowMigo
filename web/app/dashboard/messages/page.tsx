"use client";

import { useCallback, useEffect, useState } from "react";

import { Alert, Box, CircularProgress, Typography } from "@mui/material";

import ChatRoundedIcon from "@mui/icons-material/ChatRounded";

import ConversationList from "@/components/dashboard/messages/ConversationList";
import ChatWindow from "@/components/dashboard/messages/ChatWindow";

import {
  getConversations,
  getMessages,
  sendMessage,
} from "@/services/message/message.service";

import { useUser } from "@/context/user.context";

import type { ChatMessage, Conversation } from "@/types/message.type";

const MessagesPage = () => {
  const { user } = useUser();

  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const [loadingConversations, setLoadingConversations] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [sending, setSending] = useState(false);

  const [error, setError] = useState("");

  const selectedConversation =
    conversations.find(
      (conversation) => conversation.exchangeRequest._id === selectedId,
    ) || null;

  // FETCH CONVERSATIONS
  const fetchConversations = useCallback(async () => {
    try {
      const data = await getConversations();

      setConversations(data);

      setSelectedId((current) => {
        if (
          current &&
          data.some(
            (conversation) => conversation.exchangeRequest._id === current,
          )
        ) {
          return current;
        }

        return current && !data.length ? "" : current;
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load conversations.",
      );
    } finally {
      setLoadingConversations(false);
    }
  }, []);

  // FETCH MESSAGES
  const fetchMessages = useCallback(
    async (exchangeRequestId: string, showLoader = false) => {
      if (!exchangeRequestId) return;

      if (showLoader) {
        setLoadingMessages(true);
      }

      try {
        const data = await getMessages(exchangeRequestId);

        setMessages(data);

        void fetchConversations();
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Unable to load messages.",
        );
      } finally {
        if (showLoader) {
          setLoadingMessages(false);
        }
      }
    },
    [fetchConversations],
  );

  // INITIAL CONVERSATIONS + POLLING
  useEffect(() => {
    void fetchConversations();

    const interval = window.setInterval(() => {
      void fetchConversations();
    }, 5000);

    return () => window.clearInterval(interval);
  }, [fetchConversations]);

  // SELECTED CONVERSATION + MESSAGE POLLING
  useEffect(() => {
    if (!selectedId) {
      setMessages([]);
      return;
    }

    setMessages([]);

    void fetchMessages(selectedId, true);

    const interval = window.setInterval(() => {
      void fetchMessages(selectedId);
    }, 3000);

    return () => window.clearInterval(interval);
  }, [selectedId, fetchMessages]);

  // SELECT CONVERSATION
  const handleSelect = (id: string) => {
    setSelectedId(id);
    setError("");
  };

  // SEND MESSAGE
  const handleSend = async (content: string) => {
    if (!selectedId || !content.trim()) return;

    setSending(true);
    setError("");

    try {
      const message = await sendMessage(selectedId, content);

      setMessages((current) => {
        if (current.some((item) => item._id === message._id)) {
          return current;
        }

        return [...current, message];
      });

      void fetchConversations();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to send message.");

      throw err;
    } finally {
      setSending(false);
    }
  };

  // BACK TO CONVERSATIONS (MOBILE)
  const handleBack = () => {
    setSelectedId("");
  };

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 1400,
        minWidth: 0,
        mx: "auto",
        display: "flex",
        flexDirection: "column",
        gap: 2.5,
      }}
    >
      {/* PAGE HEADER */}
      <Box className="hidden md:block">
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
          <Box
            sx={{
              width: 42,
              height: 42,
              flexShrink: 0,
              display: "grid",
              placeItems: "center",
              borderRadius: 2.5,
              bgcolor: "rgba(37, 99, 235, 0.1)",
              color: "#2563EB",
            }}
          >
            <ChatRoundedIcon />
          </Box>

          <Box sx={{ minWidth: 0 }}>
            <Typography
              variant="h5"
              sx={{ fontWeight: 800, letterSpacing: -0.5 }}
            >
              Messages
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Connect and communicate with your learning partners.
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* ERROR */}
      {error && (
        <Alert severity="error" onClose={() => setError("")}>
          {error}
        </Alert>
      )}

      {/* CHAT CONTAINER */}
      <Box
        sx={{
          width: "100%",
          minWidth: 0,
          height: {
            xs: "calc(100dvh - 245px)",
            md: "calc(100dvh - 205px)",
          },
          minHeight: 480,
          maxHeight: 850,

          display: "grid",

          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            md: "320px minmax(0, 1fr)",
          },

          border: "1px solid",
          borderColor: "divider",
          borderRadius: 3,
          overflow: "hidden",
          bgcolor: "background.paper",
          boxShadow: "0 4px 20px rgba(15, 23, 42, 0.04)",
        }}
      >
        {/* COLUMN 1: CONVERSATION LIST */}
        <Box
          sx={{
            display: {
              xs: selectedId ? "none" : "flex",
              md: "flex",
            },

            width: "100%",
            height: "100%",
            minWidth: 0,
            minHeight: 0,
            overflow: "hidden",

            borderRight: {
              md: "1px solid",
            },
            borderColor: "divider",
          }}
        >
          <ConversationList
            conversations={conversations}
            selectedId={selectedId}
            loading={loadingConversations}
            onSelect={handleSelect}
          />
        </Box>

        {/* COLUMN 2: CHAT / EMPTY STATE */}
        <Box
          sx={{
            display: {
              xs: selectedId ? "flex" : "none",
              md: "flex",
            },

            width: "100%",
            height: "100%",
            minWidth: 0,
            minHeight: 0,
            overflow: "hidden",
          }}
        >
          {selectedId && selectedConversation ? (
            <ChatWindow
              partner={selectedConversation.partner}
              messages={messages}
              currentUserId={user?._id || ""}
              loading={loadingMessages}
              sending={sending}
              onSend={handleSend}
              onBack={handleBack}
            />
          ) : (
            <Box
              sx={{
                width: "100%",
                height: "100%",
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                p: 3,
                bgcolor: "#F8FAFC",
              }}
            >
              {loadingConversations ? (
                <CircularProgress size={28} />
              ) : (
                <>
                  <ChatRoundedIcon
                    sx={{
                      fontSize: 55,
                      color: "text.disabled",
                      mb: 2,
                    }}
                  />

                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                    }}
                  >
                    Select a conversation
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 1 }}
                  >
                    Choose a learning partner from the left to start chatting.
                  </Typography>
                </>
              )}
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default MessagesPage;

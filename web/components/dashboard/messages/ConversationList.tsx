"use client";

import {
  Avatar,
  Badge,
  Box,
  CircularProgress,
  List,
  ListItemButton,
  Typography,
} from "@mui/material";

import ChatBubbleOutlineRoundedIcon from "@mui/icons-material/ChatBubbleOutlineRounded";

import type { Conversation } from "@/types/message.type";

interface Props {
  conversations: Conversation[];
  selectedId: string;
  loading: boolean;
  onSelect: (id: string) => void;
}

const formatTime = (value?: string) => {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleDateString([], {
    month: "short",
    day: "numeric",
  });
};

const ConversationList = ({
  conversations,
  selectedId,
  loading,
  onSelect,
}: Props) => {
  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.paper",
      }}
    >
      <Box sx={{ p: 2, borderBottom: "1px solid", borderColor: "divider" }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 800,
          }}
        >
          Conversations
        </Typography>

        <Typography variant="caption" color="text.secondary">
          Chat with your accepted exchange partners
        </Typography>
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 5 }}>
            <CircularProgress size={25} />
          </Box>
        ) : conversations.length === 0 ? (
          <Box sx={{ textAlign: "center", px: 2, py: 6 }}>
            <ChatBubbleOutlineRoundedIcon
              sx={{ fontSize: 38, color: "text.disabled", mb: 1 }}
            />

            <Typography
              sx={{
                fontWeight: 700,
              }}
            >
              No conversations yet
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Conversations become available after an exchange request is
              accepted.
            </Typography>
          </Box>
        ) : (
          <List disablePadding>
            {conversations.map((conversation) => {
              const id = conversation.exchangeRequest._id;
              const selected = selectedId === id;

              return (
                <ListItemButton
                  key={id}
                  selected={selected}
                  onClick={() => onSelect(id)}
                  sx={{
                    px: 2,
                    py: 1.75,
                    gap: 1.5,
                    alignItems: "center",
                    borderBottom: "1px solid",
                    borderColor: "divider",
                    "&.Mui-selected": {
                      bgcolor: "rgba(37, 99, 235, 0.08)",
                    },
                    "&.Mui-selected:hover": {
                      bgcolor: "rgba(37, 99, 235, 0.12)",
                    },
                  }}
                >
                  <Badge
                    color="primary"
                    badgeContent={conversation.unreadCount}
                    invisible={conversation.unreadCount === 0}
                    overlap="circular"
                  >
                    <Avatar
                      src={conversation.partner.avatar || undefined}
                      alt={conversation.partner.name}
                    >
                      {conversation.partner.name?.charAt(0)?.toUpperCase()}
                    </Avatar>
                  </Badge>

                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: 1,
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 700,
                        }}
                        noWrap
                      >
                        {conversation.partner.name}
                      </Typography>

                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ flexShrink: 0 }}
                      >
                        {formatTime(
                          conversation.lastMessage?.createdAt ||
                            conversation.exchangeRequest.createdAt,
                        )}
                      </Typography>
                    </Box>

                    <Typography
                      variant="caption"
                      color="text.secondary"
                      noWrap
                      sx={{ display: "block", mt: 0.5 }}
                    >
                      {conversation.lastMessage?.content ||
                        "Start your conversation"}
                    </Typography>

                    <Typography
                      variant="caption"
                      color="primary"
                      noWrap
                      sx={{ display: "block", mt: 0.5 }}
                    >
                      {conversation.exchangeRequest.skillOffered?.name}
                      {" ↔ "}
                      {conversation.exchangeRequest.skillToLearn?.name}
                    </Typography>
                  </Box>
                </ListItemButton>
              );
            })}
          </List>
        )}
      </Box>
    </Box>
  );
};

export default ConversationList;

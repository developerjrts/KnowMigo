import api from "@/api/api";

import type { ChatMessage, Conversation } from "@/types/message.type";

interface ConversationsResponse {
  status: boolean;
  message: string;
  conversations: Conversation[];
}

interface MessagesResponse {
  status: boolean;
  message: string;
  messages: ChatMessage[];
}

interface SendMessageResponse {
  status: boolean;
  message: string;
  data: ChatMessage;
}

export const getConversations = async (): Promise<Conversation[]> => {
  const { data } = await api.get<ConversationsResponse>(
    "/messages/conversations",
  );

  if (!data.status) {
    throw new Error(data.message || "Unable to load conversations.");
  }

  return data.conversations ?? [];
};

export const getMessages = async (
  exchangeRequestId: string,
): Promise<ChatMessage[]> => {
  const { data } = await api.get<MessagesResponse>(
    `/messages/${exchangeRequestId}`,
  );

  if (!data.status) {
    throw new Error(data.message || "Unable to load messages.");
  }

  return data.messages ?? [];
};

export const sendMessage = async (
  exchangeRequestId: string,
  content: string,
): Promise<ChatMessage> => {
  const { data } = await api.post<SendMessageResponse>(
    `/messages/${exchangeRequestId}`,
    { content },
  );

  if (!data.status || !data.data) {
    throw new Error(data.message || "Unable to send message.");
  }

  return data.data;
};

import type {
  ExchangeRequest,
  ExchangeRequestUser,
} from "./exchangeRequest.type";

export interface ChatMessage {
  _id: string;
  exchangeRequest: string;
  sender: ExchangeRequestUser;
  recipient: string;
  content: string;
  readAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Conversation {
  exchangeRequest: ExchangeRequest;
  partner: ExchangeRequestUser;
  lastMessage: ChatMessage | null;
  unreadCount: number;
}

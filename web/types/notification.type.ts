export type NotificationType =
  | "exchange_request"
  | "request_accepted"
  | "request_rejected"
  | "new_message"
  | "session_scheduled"
  | "session_completed"
  | "system";

export interface NotificationSender {
  _id: string;
  name: string;
  username: string;
  avatar: string | null;
}

export interface Notification {
  _id: string;
  recipient: string;
  sender: NotificationSender | null;
  type: NotificationType;
  title: string;
  message: string;
  link: string;
  relatedRequest: string | null;
  isRead: boolean;
  readAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface NotificationPagination {
  currentPage: number;
  limit: number;
  totalNotifications: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface GetNotificationsResult {
  notifications: Notification[];
  pagination: NotificationPagination;
  unreadCount: number;
}

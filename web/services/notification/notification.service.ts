import api from "@/api/api";

import type {
  GetNotificationsResult,
  Notification,
} from "@/types/notification.type";

interface NotificationsResponse {
  status: boolean;
  message: string;
  notifications: Notification[];
  pagination: GetNotificationsResult["pagination"];
  unreadCount: number;
}

interface NotificationActionResponse {
  status: boolean;
  message: string;
  notification?: Notification;
}

export const getNotifications = async (
  page = 1,
  limit = 10,
): Promise<GetNotificationsResult> => {
  const { data } = await api.get<NotificationsResponse>("/notifications", {
    params: { page, limit },
  });

  if (!data.status) {
    throw new Error(data.message || "Unable to fetch notifications.");
  }

  return {
    notifications: data.notifications ?? [],
    pagination: data.pagination,
    unreadCount: data.unreadCount ?? 0,
  };
};

export const markNotificationAsRead = async (
  notificationId: string,
): Promise<void> => {
  const { data } = await api.patch<NotificationActionResponse>(
    `/notifications/${notificationId}/read`,
  );

  if (!data.status) {
    throw new Error(data.message || "Unable to update notification.");
  }
};

export const markAllNotificationsAsRead = async (): Promise<void> => {
  const { data } = await api.patch<NotificationActionResponse>(
    "/notifications/read-all",
  );

  if (!data.status) {
    throw new Error(data.message || "Unable to update notifications.");
  }
};

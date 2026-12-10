import axios from "axios";
import type { NotificationsResponse } from "../types/responses";

const baseUrl = import.meta.env.VITE_BASE_URL || "https://route-posts.routemisr.com";

function getAuthHeaders() {
  const token = localStorage.getItem("token") ?? "";
  return {
    token,
    Authorization: token ? `Bearer ${token}` : "",
  };
}

class NotificationsService {
  async getNotifications(
    unread?: boolean,
    page = 1,
    limit = 20
  ): Promise<NotificationsResponse> {
    const params = new URLSearchParams({
      page: String(page),
      limit: String(limit),
    });
    if (typeof unread === "boolean") {
      params.set("unread", String(unread));
    }

    const { data } = await axios.get(
      `${baseUrl}/notifications?${params.toString()}`,
      { headers: getAuthHeaders() }
    );
    return data;
  }

  async markAsRead(notificationId: string) {
    const { data } = await axios.patch(
      `${baseUrl}/notifications/${notificationId}/read`,
      {},
      { headers: getAuthHeaders() }
    );
    return data;
  }

  async markAllAsRead() {
    const { data } = await axios.patch(
      `${baseUrl}/notifications/read-all`,
      {},
      { headers: getAuthHeaders() }
    );
    return data;
  }
}

export const notificationsService = new NotificationsService();

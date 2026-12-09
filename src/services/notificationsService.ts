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
    unread = false,
    page = 1,
    limit = 10
  ): Promise<NotificationsResponse> {
    const { data } = await axios.get(
      `${baseUrl}/notifications?unread=${unread}&page=${page}&limit=${limit}`,
      { headers: getAuthHeaders() }
    );
    return data;
  }
}

export const notificationsService = new NotificationsService();


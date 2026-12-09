import axios from "axios";
import type {
  ChangePasswordResponse,
  FollowResponse,
  PostsResponse,
  SuggestionsResponse,
  UploadPhotoResponse,
  UserProfileResponse,
} from "../types/responses";

const baseUrl = import.meta.env.VITE_BASE_URL || "https://route-posts.routemisr.com";

function getAuthHeaders() {
  const token = localStorage.getItem("token") ?? "";
  return {
    token,
    Authorization: token ? `Bearer ${token}` : "",
  };
}

class UsersService {
  async changePassword(payload: {
    password: string;
    newPassword: string;
  }): Promise<ChangePasswordResponse> {
    const { data } = await axios.patch(
      `${baseUrl}/users/change-password`,
      payload,
      { headers: getAuthHeaders() }
    );
    return data;
  }

  async uploadProfilePhoto(photo: File): Promise<UploadPhotoResponse> {
    const formData = new FormData();
    formData.append("photo", photo);

    const { data } = await axios.put(
      `${baseUrl}/users/upload-photo`,
      formData,
      { headers: getAuthHeaders() }
    );
    return data;
  }

  async getUserProfile(userId: string): Promise<UserProfileResponse> {
    const { data } = await axios.get(`${baseUrl}/users/${userId}/profile`, {
      headers: getAuthHeaders(),
    });
    return data;
  }

  async getUserPosts(
    userId: string,
    page = 1,
    limit = 20
  ): Promise<PostsResponse> {
    const { data } = await axios.get(
      `${baseUrl}/users/${userId}/posts?page=${page}&limit=${limit}`,
      { headers: getAuthHeaders() }
    );
    return data;
  }

  async toggleFollow(userId: string): Promise<FollowResponse> {
    const { data } = await axios.put(
      `${baseUrl}/users/${userId}/follow`,
      {},
      { headers: getAuthHeaders() }
    );
    return data;
  }

  async getFollowSuggestions(
    page = 1,
    limit = 10,
    q = ""
  ): Promise<SuggestionsResponse> {
    const query = new URLSearchParams({
      page: String(page),
      limit: String(limit),
    });
    if (q.trim()) query.set("q", q.trim());

    const { data } = await axios.get(
      `${baseUrl}/users/suggestions?${query.toString()}`,
      { headers: getAuthHeaders() }
    );
    return data;
  }
}

export const usersService = new UsersService();


import axios from "axios";
import type {
  BookmarkResponse,
  DeletePostResponse,
  LikeResponse,
  PostsResponse,
  SharePostResponse,
  SinglePostResponse,
} from "../types/responses";

const baseUrl = import.meta.env.VITE_BASE_URL || "https://route-posts.routemisr.com";

function getAuthHeaders() {
  const token = localStorage.getItem("token") ?? "";
  return {
    token,
    Authorization: token ? `Bearer ${token}` : "",
  };
}

type getPostsParams = {
    only?: "all" | "me" | "following"
}

class PostsService{

    async getAllPosts(obj: getPostsParams = {only : "all"}): Promise<PostsResponse>{
     const {data} = await axios.get(`${baseUrl}/posts/feed?only=${obj?.only}` 
       , {
      headers: {
        token: localStorage.getItem("token"),
      },
    })

    return data;
    }

    async  getPostDetails(postId:string ): Promise<SinglePostResponse>{
      const {data} = await axios.get(`${baseUrl}/posts/${postId}` , {
      headers: {
        token: localStorage.getItem("token"),
      },
    })

    return data;
    }


    async deletePost( postId:string ): Promise<DeletePostResponse>{

      const {data} = await axios.delete(`${baseUrl}/posts/${postId}` , {
      headers: {
        token: localStorage.getItem("token"),
      },

    })
    return data;
    }

    async getBookmarks(page = 1, limit = 20): Promise<PostsResponse> {
      const { data } = await axios.get(
        `${baseUrl}/users/bookmarks?limit=${limit}&page=${page}`,
        { headers: getAuthHeaders() }
      );
      return data;
    }

    async toggleLike(postId: string): Promise<LikeResponse> {
      const { data } = await axios.put(
        `${baseUrl}/posts/${postId}/like`,
        {},
        { headers: getAuthHeaders() }
      );
      return data;
    }

    async toggleBookmark(postId: string): Promise<BookmarkResponse> {
      const { data } = await axios.put(
        `${baseUrl}/posts/${postId}/bookmark`,
        {},
        { headers: getAuthHeaders() }
      );
      return data;
    }

    async sharePost(postId: string, body?: string): Promise<SharePostResponse> {
      const payload = body?.trim() ? { body: body.trim() } : {};
      const { data } = await axios.post(
        `${baseUrl}/posts/${postId}/share`,
        payload,
        { headers: getAuthHeaders() }
      );
      return data;
    }
}


export const postsService =  new PostsService()
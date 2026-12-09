import axios from "axios";
import type { CommentsResponse, CreateCommentResponse } from "../types/responses";

const baseUrl = import.meta.env.VITE_BASE_URL || "https://route-posts.routemisr.com";

class CommentsService{

   async getPostComments(postId: string) : Promise<CommentsResponse>{
      const  {data} = await axios.get(`${baseUrl}/posts/${postId}/comments` , {
            headers:{
                token: localStorage.getItem("token")
            }
        })

        return data;
    }


    async createComment(postId: string, commentContent: string): Promise<CreateCommentResponse> {

    const formData = new FormData()
    formData.set("content", commentContent)

    const { data } = await axios.post(`${baseUrl}/posts/${postId}/comments`, formData, {
        headers: {
            token: localStorage.getItem("token")
        }
    })

    return data;
}

    async updateComment(postId: string, commentId: string, commentContent: string): Promise<CreateCommentResponse> {

    const formData = new FormData()
    formData.set("content", commentContent)

    const { data } = await axios.put(`${baseUrl}/posts/${postId}/comments/${commentId}`, formData, {
        headers: {
            token: localStorage.getItem("token")
        }
    })

    return data;
}

    async deleteComment(postId: string, commentId: string){
  const {data} =await axios.delete(`${baseUrl}/posts/${postId}/comments/${commentId}` , {
            headers:{
                token: localStorage.getItem("token")
            }
        })
        return data ; 
}
}

export const commentsService = new CommentsService()
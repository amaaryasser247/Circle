import type { PostUser } from "./postUser";

export interface Comment {
  _id: string;
  content: string;
  commentCreator: PostUser;
  post: string;
  parentComment: string | null;
  likes: string[];
  createdAt: string;
}
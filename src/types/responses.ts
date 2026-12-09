
import type { Comment } from '../interfaces/comment';
import type { CreatedComment } from '../interfaces/createdComment';
import type { Post } from '../interfaces/post';
import type { User } from '../interfaces/user';
import type { CommentsPagination, Pagination } from './paginations';


export type PostsResponse = {
  success: boolean;
  message: string;
  data: {
    posts: Post[];
  };
  meta: {
    pagination: Pagination;
  };
};

export type SinglePostResponse = {
  success: boolean;
  message: string;
  data: {
    post: Post;
  };
}

export type CommentsResponse = {
  success: boolean;
  message: string;
  data: {
    comments: Comment[];
  };
  meta: {
    pagination: CommentsPagination;
  };


}



export type CreatePostResponse = {
  success: boolean;
  message: string;  
  data:{
    post: Post;
  }
}

export type DeletePostResponse = CreatePostResponse;

export interface CreateCommentResponse {
  success: boolean;
  message: string;
  data: {
    comment: CreatedComment;
  };
}

export type UserProfileResponse = {
  success: boolean;
  message: string;
  data: {
    isFollowing?: boolean;
    user: User;
  };
};

export type FollowResponse = {
  success: boolean;
  message: string;
  data: {
    following: boolean;
    followersCount?: number;
  };
};

export type LikeResponse = {
  success: boolean;
  message: string;
  data: {
    liked: boolean;
    likesCount: number;
    post?: Post;
  };
};

export type BookmarkResponse = {
  success: boolean;
  message: string;
  data: {
    bookmarked: boolean;
    bookmarksCount?: number;
  };
};

export type SharePostResponse = SinglePostResponse;

export type ChangePasswordResponse = {
  success: boolean;
  message: string;
  data?: {
    token?: string;
  };
};

export type UploadPhotoResponse = {
  success: boolean;
  message: string;
  data?: {
    photo?: string;
    user?: User;
  };
};

export type SuggestedUser = {
  _id: string;
  name: string;
  username: string;
  photo: string;
  mutualFollowersCount?: number;
  followersCount: number;
};

export type SuggestionsResponse = {
  success: boolean;
  message: string;
  data: {
    suggestions: SuggestedUser[];
  };
  meta?: {
    pagination: Pagination;
  };
};

export type NotificationItem = {
  _id: string;
  type: string;
  entityType?: string;
  entityId?: string;
  isRead: boolean;
  createdAt: string;
  actor: {
    _id: string;
    name: string;
    username?: string;
    photo: string;
  };
};

export type NotificationsResponse = {
  success: boolean;
  message: string;
  data: {
    notifications: NotificationItem[];
  };
  meta?: {
    pagination: Pagination;
  };
};




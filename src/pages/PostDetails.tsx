import { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { addToast } from "@heroui/react";
import { postsService } from "../services/postsService";
import { commentsService } from "../services/commentsService";
import { LanguageContext } from "../contexts/LanguageContext";
import type { Post } from "../interfaces/post";
import type { Comment } from "../interfaces/comment";
import PostCard from "../components/PostCard";
import LoadingScreen from "../components/LoadingScreen";

async function fetchPostData(postId: string) {
  const [postResponse, commentsResponse] = await Promise.all([
    postsService.getPostDetails(postId),
    commentsService.getPostComments(postId),
  ]);

  return {
    post: postResponse.data.post,
    comments: commentsResponse.data.comments,
  };
}

export default function PostDetails() {
  const { postId } = useParams();
  const { t } = useContext(LanguageContext);
  const [post, setPost] = useState<Post>();
  const [comments, setComments] = useState<Comment[]>([]);
  const [hasError, setHasError] = useState(false);

 
  useEffect(() => {
    if (!postId) return;

    let ignore = false;
    setPost(undefined);
    setComments([]);
    setHasError(false);

    async function load() {
      try {
        const data = await fetchPostData(postId!);
        if (ignore) return;
        setPost(data.post);
        setComments(data.comments);
      } catch (err) {
        console.log(err);
        if (!ignore) setHasError(true);
      }
    }

    load();

    return () => {
      ignore = true;
    };
  }, [postId]);

  
  async function refresh() {
    if (!postId) return;
    try {
      const data = await fetchPostData(postId);
      setPost(data.post);
      setComments(data.comments);
    } catch (err) {
      console.log(err);
    }
  }

  async function deleteComment(postIdParam: string, commentId: string) {
    try {
      await commentsService.deleteComment(postIdParam, commentId);
      addToast({
        title: "Success",
        description: "comment deleted successfully",
        color: "success",
      });
      await refresh();
    } catch (err) {
      console.log(err);
      addToast({
        title: "Error",
        description: "could not delete the comment",
        color: "danger",
      });
    }
  }

  if (hasError) {
    return (
      <div className="w-full px-4 py-16 text-center">
        <p className="mb-4 text-gray-600 dark:text-slate-400">{t("couldNotLoadPost")}</p>
        <Link to="/" className="font-semibold text-sky-600 dark:text-sky-400 hover:underline">
          {t("backToFeed")}
        </Link>
      </div>
    );
  }

    if (!post)
    return (
      <div className="w-full px-4 py-6">
        <LoadingScreen posts={1} showComposer={false} />
      </div>
    );

  return (
    <div className="w-full px-4 py-6">
      <PostCard
        {...post}
        comments={comments}
        getPosts={refresh}
        deleteComment={deleteComment}
      />
    </div>
  );
}
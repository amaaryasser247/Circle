import { useCallback, useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Avatar, Button, addToast } from "@heroui/react";
import { ArrowLeft, UserCheck, UserPlus } from "lucide-react";
import { usersService } from "../services/usersService";
import { postsService } from "../services/postsService";
import { commentsService } from "../services/commentsService";
import { authContext } from "../contexts/authContext";
import { LanguageContext } from "../contexts/LanguageContext";
import PostCard from "../components/PostCard";
import LoadingScreen from "../components/LoadingScreen";
import type { Post } from "../interfaces/post";
import type { User } from "../interfaces/user";

export default function UserProfile() {
  const { userId } = useParams<{ userId: string }>();
  const navigate = useNavigate();
  const { user: myUser } = useContext(authContext);
  const { t } = useContext(LanguageContext);

  const [profileUser, setProfileUser] = useState<User | null>(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isTogglingFollow, setIsTogglingFollow] = useState(false);

  const loadProfile = useCallback(async () => {
    if (!userId) return;
    try {
      setIsLoading(true);
      const [profileRes, postsRes] = await Promise.all([
        usersService.getUserProfile(userId),
        usersService.getUserPosts(userId),
      ]);
      setProfileUser(profileRes.data.user);
      setIsFollowing(Boolean(profileRes.data.isFollowing));
      setPosts(postsRes.data.posts ?? []);
    } catch (err) {
      console.log(err);
      addToast({
        title: "Error",
        description: "Could not load user profile",
        color: "danger",
      });
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    if (userId && myUser?._id === userId) {
      navigate("/profile", { replace: true });
      return;
    }
    loadProfile();
  }, [userId, myUser?._id, navigate, loadProfile]);

  async function handleFollowToggle() {
    if (!userId) return;
    try {
      setIsTogglingFollow(true);
      const res = await usersService.toggleFollow(userId);
      const next = res.data?.following ?? !isFollowing;
      setIsFollowing(next);
      setProfileUser((prev) =>
        prev
          ? {
              ...prev,
              followersCount:
                typeof res.data?.followersCount === "number"
                  ? res.data.followersCount
                  : prev.followersCount + (next ? 1 : -1),
            }
          : prev
      );
    } catch (err) {
      console.log(err);
      addToast({
        title: "Error",
        description: "Could not update follow status",
        color: "danger",
      });
    } finally {
      setIsTogglingFollow(false);
    }
  }

  async function handleDeletePost(postId: string) {
    await postsService.deletePost(postId);
    await loadProfile();
  }

  async function handleDeleteComment(postId: string, commentId: string) {
    await commentsService.deleteComment(postId, commentId);
    await loadProfile();
  }

  if (isLoading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-6">
        <LoadingScreen showComposer={false} />
      </div>
    );
  }

  if (!profileUser) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 text-center text-slate-600 dark:text-slate-400">
        {t("userNotFound")}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-3 sm:px-4 py-4 sm:py-6">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-xs hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
      >
        <ArrowLeft size={16} />
        {t("back")}
      </button>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="h-32 sm:h-44 bg-linear-to-r from-slate-900 via-blue-950 to-slate-800">
          {profileUser.cover && (
            <img
              src={profileUser.cover}
              alt="Cover"
              className="h-full w-full object-cover"
            />
          )}
        </div>

        <div className="px-4 sm:px-6 pb-5 sm:pb-6">
          <div className="-mt-10 sm:-mt-12 flex flex-wrap items-end justify-between gap-3 sm:gap-4">
            <div className="flex items-end gap-3 sm:gap-4 min-w-0">
              <Avatar
                src={profileUser.photo}
                name={profileUser.name}
                className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 border-4 border-white dark:border-slate-900 shadow-md"
              />
              <div className="pb-1 min-w-0">
                <h1 className="truncate text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
                  {profileUser.name}
                </h1>
                <p className="truncate text-xs sm:text-sm text-slate-500 dark:text-slate-400">@{profileUser.username}</p>
              </div>
            </div>

            <Button
              color={isFollowing ? "default" : "primary"}
              variant={isFollowing ? "flat" : "solid"}
              isLoading={isTogglingFollow}
              onPress={handleFollowToggle}
              startContent={
                isFollowing ? <UserCheck size={16} /> : <UserPlus size={16} />
              }
              className="rounded-xl font-semibold"
            >
              {isFollowing ? t("following") : t("follow")}
            </Button>
          </div>

          <div className="mt-5 sm:mt-6 grid grid-cols-3 gap-2 sm:gap-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 sm:p-3 text-center dark:border-slate-700 dark:bg-slate-800">
              <p className="text-[10px] sm:text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400">
                {t("followersTitle")}
              </p>
              <p className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
                {profileUser.followersCount ?? 0}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 sm:p-3 text-center dark:border-slate-700 dark:bg-slate-800">
              <p className="text-[10px] sm:text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400">
                {t("followingTitle")}
              </p>
              <p className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
                {profileUser.followingCount ?? 0}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 sm:p-3 text-center dark:border-slate-700 dark:bg-slate-800">
              <p className="text-[10px] sm:text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400">
                {t("postsTitle")}
              </p>
              <p className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
                {posts.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {posts.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
            {t("noPostsYet")}
          </div>
        ) : (
          posts.map((post) => (
            <PostCard
              key={post._id}
              {...post}
              deletePost={handleDeletePost}
              deleteComment={handleDeleteComment}
              getPosts={loadProfile}
            />
          ))
        )}
      </div>
    </div>
  );
}


import { useContext, useRef, useState, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import { Avatar, Spinner, addToast } from "@heroui/react";
import { Camera, KeyRound, Mail } from "lucide-react";
import { authContext } from "../contexts/authContext";
import { LanguageContext } from "../contexts/LanguageContext";
import { usersService } from "../services/usersService";
import { postsService } from "../services/postsService";
import { commentsService } from "../services/commentsService";
import { usePosts } from "../hooks/usePosts";
import PostCard from "../components/PostCard";
import LoadingScreen from "../components/LoadingScreen";

export default function Profile() {
  const { user, getUserProfile } = useContext(authContext);
  const { t } = useContext(LanguageContext);
  const [tab, setTab] = useState<"me" | "saved">("me");
  const { posts, getPosts, isLoading } = usePosts({ only: tab });
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handlePhotoChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.currentTarget.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      await usersService.uploadProfilePhoto(file);
      getUserProfile();
      addToast({
        title: "Success",
        description: "Profile photo updated successfully",
        color: "success",
      });
    } catch (err) {
      console.log(err);
      addToast({
        title: "Error",
        description: "Could not upload profile photo",
        color: "danger",
      });
    } finally {
      setIsUploading(false);
    }
  }

  async function deletePost(postId: string) {
    await postsService.deletePost(postId);
    getPosts();
  }

  async function deleteComment(postId: string, commentId: string) {
    await commentsService.deleteComment(postId, commentId);
    getPosts();
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-3 sm:px-4 py-4 sm:py-6">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="h-32 sm:h-44 bg-linear-to-r from-slate-900 via-blue-950 to-slate-800" />

        <div className="px-4 sm:px-6 pb-5 sm:pb-6">
          <div className="-mt-10 sm:-mt-12 flex flex-wrap items-end justify-between gap-3 sm:gap-4">
            <div className="flex items-end gap-3 sm:gap-4 min-w-0">
              <div className="relative shrink-0">
                <Avatar
                  src={user?.photo}
                  name={user?.name}
                  className="h-20 w-20 sm:h-24 sm:w-24 border-4 border-white dark:border-slate-900 shadow-md"
                />
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={isUploading}
                  onClick={() => fileInputRef.current?.click()}
                  title="Upload profile photo"
                  className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  {isUploading ? <Spinner size="sm" /> : <Camera size={15} />}
                </button>
              </div>

              <div className="pb-1 min-w-0">
                <h1 className="truncate text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
                  {user?.name}
                </h1>
                <p className="truncate text-xs sm:text-sm text-slate-500 dark:text-slate-400">@{user?.username}</p>
              </div>
            </div>

            <Link
              to="/settings"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 sm:px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <KeyRound size={14} />
              {t("changePassword")}
            </Link>
          </div>

          <div className="mt-5 sm:mt-6 grid grid-cols-3 gap-2 sm:gap-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 sm:p-3 text-center dark:border-slate-700 dark:bg-slate-800">
              <p className="text-[10px] sm:text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400">
                {t("followersTitle")}
              </p>
              <p className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
                {user?.followersCount ?? 0}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 sm:p-3 text-center dark:border-slate-700 dark:bg-slate-800">
              <p className="text-[10px] sm:text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400">
                {t("followingTitle")}
              </p>
              <p className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
                {user?.followingCount ?? 0}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 sm:p-3 text-center dark:border-slate-700 dark:bg-slate-800">
              <p className="text-[10px] sm:text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400">
                {t("bookmarksTitle")}
              </p>
              <p className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
                {user?.bookmarksCount ?? 0}
              </p>
            </div>
          </div>

          {user?.email && (
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Mail size={14} />
              <span>{user.email}</span>
            </div>
          )}
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <button
          type="button"
          onClick={() => setTab("me")}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
            tab === "me"
              ? "bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400"
              : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
          }`}
        >
          {t("myPosts")}
        </button>
        <button
          type="button"
          onClick={() => setTab("saved")}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
            tab === "saved"
              ? "bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400"
              : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
          }`}
        >
          {t("saved")}
        </button>
      </div>

      {isLoading ? (
        <LoadingScreen showComposer={false} />
      ) : posts.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
          {t("noPostsHereYet")}
        </div>
      ) : (
        <div className="space-y-6">
          {posts.map((post) => (
            <PostCard
              key={post._id}
              {...post}
              deletePost={deletePost}
              deleteComment={deleteComment}
              getPosts={getPosts}
            />
          ))}
        </div>
      )}
    </div>
  );
}

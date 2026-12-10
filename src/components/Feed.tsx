import { useContext, useState } from "react";
import { postsService } from "../services/postsService";
import PostCard from "./PostCard";
import CreatePost from "./CreatePost";
import SuggestedFriends from "./SuggestedFriends";
import { addToast, Spinner } from "@heroui/react";
import { commentsService } from "../services/commentsService";
import { usePosts } from "../hooks/usePosts";
import LoadingScreen from "./LoadingScreen";
import { Bookmark, Globe, Newspaper, User } from "lucide-react";
import { LanguageContext, type TranslationKey } from "../contexts/LanguageContext";

type FeedTab = "following" | "me" | "all" | "saved";

const FEED_TABS: { key: FeedTab; labelKey: TranslationKey; icon: typeof Newspaper }[] = [
  { key: "following", labelKey: "feed", icon: Newspaper },
  { key: "me", labelKey: "myPosts", icon: User },
  { key: "all", labelKey: "community", icon: Globe },
  { key: "saved", labelKey: "saved", icon: Bookmark },
];

export default function Feed() {
  const { t } = useContext(LanguageContext);
  const [activeTab, setActiveTab] = useState<FeedTab>("all");
  const { posts, getPosts, isLoading, isFetching } = usePosts({
    only: activeTab,
  });

  async function deletePost(postId: string) {
    await postsService.deletePost(postId);
    getPosts();

    addToast({
      title: "success",
      description: "post deleted successfully",
      color: "success",
    });
  }

  async function deleteComment(postId: string, commentId: string) {
    await commentsService.deleteComment(postId, commentId);
    getPosts();
  }

  return (
    <div className="mx-auto max-w-7xl px-3 sm:px-4 py-4 sm:py-6">
      {isFetching && !isLoading && (
        <span className="fixed left-1/2 top-20 z-50 -translate-x-1/2 rounded-full bg-white dark:bg-slate-800 px-6 py-2 shadow-xl">
          <Spinner size="sm" />
        </span>
      )}

      <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12">
        {/* Left Sidebar */}
        <aside className="lg:col-span-3">
          <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 p-2 sm:grid-cols-4 sm:p-3 lg:sticky lg:top-20 lg:grid-cols-1 lg:gap-0 lg:space-y-1 shadow-sm">
            {FEED_TABS.map(({ key, labelKey, icon: Icon }) => {
              const isActive = activeTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveTab(key)}
                  className={`flex w-full items-center justify-center lg:justify-start gap-2 sm:gap-3 rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold transition ${
                    isActive
                      ? "bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400"
                      : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
                  }`}
                >
                  <Icon size={17} className="shrink-0" />
                  <span className="truncate">{t(labelKey)}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Center Feed */}
        <main className="space-y-4 sm:space-y-6 lg:col-span-6">
          <CreatePost onPostCreated={getPosts} />

          {isLoading ? (
            <LoadingScreen showComposer={false} />
          ) : posts.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 p-10 text-center text-sm text-slate-500 dark:text-slate-400">
              {t("noPostsYet")}
            </div>
          ) : (
            posts.map((post) => (
              <PostCard
                key={post._id}
                {...post}
                deletePost={deletePost}
                deleteComment={deleteComment}
                getPosts={getPosts}
              />
            ))
          )}
        </main>

        {/* Right Sidebar */}
        <div className="lg:col-span-3">
          <div className="lg:sticky lg:top-20">
            <SuggestedFriends />
          </div>
        </div>
      </div>
    </div>
  );
}

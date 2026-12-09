import { useState } from "react";
import { postsService } from "../services/postsService";
import PostCard from "./PostCard";
import CreatePost from "./CreatePost";
import SuggestedFriends from "./SuggestedFriends";
import { addToast, Spinner } from "@heroui/react";
import { commentsService } from "../services/commentsService";
import { usePosts } from "../hooks/usePosts";
import LoadingScreen from "./LoadingScreen";
import { Bookmark, Globe, Newspaper, User } from "lucide-react";

type FeedTab = "following" | "me" | "all" | "saved";

const FEED_TABS: { key: FeedTab; label: string; icon: typeof Newspaper }[] = [
  { key: "following", label: "Feed", icon: Newspaper },
  { key: "me", label: "My Posts", icon: User },
  { key: "all", label: "Community", icon: Globe },
  { key: "saved", label: "Saved", icon: Bookmark },
];

export default function Feed() {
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
    <div className="mx-auto max-w-7xl px-4 py-6">
      {isFetching && !isLoading && (
        <span className="fixed left-1/2 top-20 z-50 -translate-x-1/2 rounded-full bg-white px-6 py-2 shadow-xl">
          <Spinner size="sm" />
        </span>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Sidebar */}
        <aside className="lg:col-span-3">
          <div className="sticky top-20 space-y-1 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            {FEED_TABS.map(({ key, label, icon: Icon }) => {
              const isActive = activeTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveTab(key)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? "bg-blue-50 text-blue-600"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Icon size={18} />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Center Feed */}
        <main className="space-y-6 lg:col-span-6">
          <CreatePost onPostCreated={getPosts} />

          {isLoading ? (
            <LoadingScreen showComposer={false} />
          ) : posts.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
              No posts yet.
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
          <div className="sticky top-20">
            <SuggestedFriends />
          </div>
        </div>
      </div>
    </div>
  );
}

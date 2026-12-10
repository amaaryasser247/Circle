import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Avatar, addToast } from "@heroui/react";
import { Search, UserCheck, UserPlus, Users } from "lucide-react";
import { usersService } from "../services/usersService";
import { LanguageContext } from "../contexts/LanguageContext";
import type { SuggestedUser } from "../types/responses";

export default function SuggestedFriends() {
  const { t } = useContext(LanguageContext);
  const [suggestions, setSuggestions] = useState<SuggestedUser[]>([]);
  const [search, setSearch] = useState("");
  const [followingMap, setFollowingMap] = useState<Record<string, boolean>>({});
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        setIsLoading(true);
        const res = await usersService.getFollowSuggestions(1, 5, search);
        setSuggestions(res.data.suggestions ?? []);
      } catch (err) {
        console.log(err);
      } finally {
        setIsLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  async function handleFollowToggle(userId: string) {
    try {
      setLoadingId(userId);
      const res = await usersService.toggleFollow(userId);
      const nextFollowing = res.data?.following ?? !followingMap[userId];

      setFollowingMap((prev) => ({ ...prev, [userId]: nextFollowing }));
      setSuggestions((prev) =>
        prev.map((u) =>
          u._id === userId
            ? {
                ...u,
                followersCount:
                  typeof res.data?.followersCount === "number"
                    ? res.data.followersCount
                    : u.followersCount + (nextFollowing ? 1 : -1),
              }
            : u
        )
      );
    } catch (err) {
      console.log(err);
      addToast({
        title: "Error",
        description: "Could not update follow status",
        color: "danger",
      });
    } finally {
      setLoadingId(null);
    }
  }

  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users size={18} className="text-blue-600 dark:text-blue-400" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {t("suggestedFriends")}
          </h3>
        </div>
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          {suggestions.length}
        </span>
      </div>

      <div className="relative mb-4">
        <Search
          size={15}
          className="absolute start-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t("searchFriends")}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 ps-9 pe-3 text-xs text-slate-800 outline-none focus:border-blue-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:bg-slate-800"
        />
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-14 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800"
            />
          ))}
        </div>
      ) : suggestions.length === 0 ? (
        <p className="py-4 text-center text-xs text-slate-500 dark:text-slate-400">
          {t("noSuggestions")}
        </p>
      ) : (
        <div className="space-y-3">
          {suggestions.map((user) => {
            const isFollowing = !!followingMap[user._id];
            return (
              <div
                key={user._id}
                className="rounded-xl border border-slate-100 p-2.5 transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/60"
              >
                <div className="flex items-center justify-between gap-2">
                  <Link
                    to={`/profile/${user._id}`}
                    className="flex min-w-0 items-center gap-2.5"
                  >
                    <Avatar
                      src={user.photo}
                      name={user.name}
                      className="h-9 w-9 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-slate-900 dark:text-slate-100">
                        {user.name}
                      </p>
                      <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                        @{user.username}
                      </p>
                    </div>
                  </Link>

                  <button
                    type="button"
                    disabled={loadingId === user._id}
                    onClick={() => handleFollowToggle(user._id)}
                    className={`flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      isFollowing
                        ? "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                        : "bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-400 dark:hover:bg-blue-900/60"
                    }`}
                  >
                    {isFollowing ? (
                      <>
                        <UserCheck size={13} />
                        {t("following")}
                      </>
                    ) : (
                      <>
                        <UserPlus size={13} />
                        {t("follow")}
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-2">
                  <span className="inline-block rounded-full bg-slate-100 px-2 py-0.5 text-[11px] text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                    {user.followersCount} {t("followers")}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </aside>
  );
}


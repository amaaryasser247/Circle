import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Avatar, Spinner } from "@heroui/react";
import {
  Bell,
  CheckCheck,
  Heart,
  MessageCircle,
  Share2,
  UserPlus,
} from "lucide-react";
import { notificationsService } from "../services/notificationsService";
import { LanguageContext, type TranslationKey } from "../contexts/LanguageContext";
import type { NotificationItem } from "../types/responses";

function getNotificationKey(item: NotificationItem): TranslationKey {
  switch (item.type) {
    case "like_post":
      return "likedYourPost";
    case "comment_post":
      return "commentedOnYourPost";
    case "share_post":
      return "sharedYourPost";
    case "follow":
      return "startedFollowingYou";
    default:
      return "interactedWithYou";
  }
}

function getNotificationIcon(type: string) {
  switch (type) {
    case "like_post":
      return <Heart size={12} className="text-rose-500" />;
    case "comment_post":
      return <MessageCircle size={12} className="text-blue-600" />;
    case "share_post":
      return <Share2 size={12} className="text-emerald-600" />;
    default:
      return <UserPlus size={12} className="text-blue-600" />;
  }
}

export default function Notifications() {
  const { t } = useContext(LanguageContext);
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isMarkingAll, setIsMarkingAll] = useState(false);

  const hasUnread = notifications.some((item) => !item.isRead);
  const displayedNotifications = unreadOnly
    ? notifications.filter((item) => !item.isRead)
    : notifications;

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        setIsLoading(true);
        const res = await notificationsService.getNotifications(
          undefined,
          1,
          20
        );
        if (!ignore) {
          setNotifications(res.data.notifications ?? []);
        }
      } catch (err) {
        console.log(err);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }
    load();
    return () => {
      ignore = true;
    };
  }, []);

  async function handleMarkAllAsRead() {
    if (!hasUnread || isMarkingAll) return;

    // Remove all blue dots immediately in UI
    setNotifications((prev) => prev.map((item) => ({ ...item, isRead: true })));

    try {
      setIsMarkingAll(true);
      await notificationsService.markAllAsRead();
    } catch (err) {
      console.log(err);
    } finally {
      setIsMarkingAll(false);
    }
  }

  async function handleMarkOneAsRead(notificationId: string) {
    setNotifications((prev) =>
      prev.map((item) =>
        item._id === notificationId ? { ...item, isRead: true } : item
      )
    );

    try {
      await notificationsService.markAsRead(notificationId);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-3 sm:px-4 py-4 sm:py-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
          <div className="min-w-0">
            <h1 className="flex items-center gap-2 text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
              <Bell size={20} className="shrink-0 text-blue-600 dark:text-blue-400" />
              {t("notifications")}
            </h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {t("notificationsSubtitle")}
            </p>
          </div>

          <div className="flex w-full sm:w-auto flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={!hasUnread || isMarkingAll}
              onClick={handleMarkAllAsRead}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-600 transition hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-blue-950/60 dark:text-blue-400 dark:hover:bg-blue-900/60"
            >
              <CheckCheck size={14} />
              {t("markAsRead")}
            </button>

            <button
              type="button"
              onClick={() => setUnreadOnly(false)}
              className={`flex-1 sm:flex-none rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                !unreadOnly
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              }`}
            >
              {t("all")}
            </button>
            <button
              type="button"
              onClick={() => setUnreadOnly(true)}
              className={`flex-1 sm:flex-none rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                unreadOnly
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              }`}
            >
              {t("unread")}
            </button>
          </div>
        </div>

        <div className="mt-4 space-y-2">
          {isLoading ? (
            <div className="flex justify-center py-10">
              <Spinner />
            </div>
          ) : displayedNotifications.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              {unreadOnly ? t("noUnreadNotifications") : t("noNotifications")}
            </p>
          ) : (
            displayedNotifications.map((item) => {
              const targetUrl =
                item.entityType === "post" && item.entityId
                  ? `/${item.entityId}`
                  : `/profile/${item.actor._id}`;

              return (
                <Link
                  key={item._id}
                  to={targetUrl}
                  onClick={() => {
                    if (!item.isRead) handleMarkOneAsRead(item._id);
                  }}
                  className={`flex items-start justify-between gap-3 rounded-xl border p-3 sm:p-4 transition hover:bg-slate-50 dark:hover:bg-slate-800/70 ${
                    item.isRead
                      ? "border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900"
                      : "border-blue-100 bg-blue-50/40 dark:border-blue-900/50 dark:bg-blue-950/30"
                  }`}
                >
                  <div className="flex min-w-0 flex-1 items-start gap-3">
                    <div className="relative shrink-0">
                      <Avatar
                        src={item.actor?.photo}
                        name={item.actor?.name}
                        className="h-10 w-10 sm:h-11 sm:w-11"
                      />
                      <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border border-slate-200 bg-white shadow-xs dark:border-slate-700 dark:bg-slate-800">
                        {getNotificationIcon(item.type)}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 wrap-break-word">
                        <span className="font-bold">{item.actor?.name}</span>{" "}
                        {t(getNotificationKey(item))}
                      </p>
                      <p className="mt-1 text-[11px] sm:text-xs text-slate-400 dark:text-slate-500">
                        {new Date(item.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {!item.isRead && (
                    <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-blue-600" />
                  )}
                </Link>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

/* eslint-disable no-unused-vars, @typescript-eslint/no-unused-vars */
import {
  Avatar,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Textarea,
  Button,
  Input,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  addToast,
} from "@heroui/react";

import {
  Heart,
  MessageCircle,
  Share2,
  MoreHorizontal,
  Edit2,
  Trash,
  ImagePlus,
  X,
  Bookmark,
} from "lucide-react";

import { useContext, useEffect, useRef, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

import { authContext } from "./../contexts/authContext";
import { LanguageContext } from "../contexts/LanguageContext";
import { commentsService } from "../services/commentsService";
import { postsService } from "../services/postsService";

const baseUrl = import.meta.env.VITE_BASE_URL || "https://route-posts.routemisr.com";

interface PostCardProps extends Post {
  comments?: Comment[];
  deletePost?: (_postId: string) => Promise<void>;
  deleteComment?: (_postId: string, _commentId: string) => Promise<void>;
  getPosts?: () => Promise<void>;
  likes?: string[];
  bookmarked?: boolean;
  isShare?: boolean;
  sharedPost?: Post | null;
}

type Comment = {
  _id: string;
  content: string;
  commentCreator: {
    _id: string;
    name: string;
    photo: string;
  };
};

type Post = {
  _id: string;
  body: string;
  image: string;
  user: {
    _id: string;
    name: string;
    username: string;
    photo: string;
  };
  createdAt: string;
  commentsCount: number;
  topComment: Comment | null;
  sharesCount: number;
  likesCount: number;
};

function getTimeAgo(date: string) {
  const now = new Date();
  const postDate = new Date(date);

  const diffInSeconds = Math.floor(
    (now.getTime() - postDate.getTime()) / 1000
  );

  if (diffInSeconds < 60) {
    return "Just now";
  }

  const minutes = Math.floor(diffInSeconds / 60);

  if (minutes < 60) {
    return `${minutes} ${minutes === 1 ? "minute" : "minutes"} ago`;
  }

  const hours = Math.floor(minutes / 60);

  if (hours < 24) {
    return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;
  }

  const days = Math.floor(hours / 24);

  if (days < 7) {
    return `${days} ${days === 1 ? "day" : "days"} ago`;
  }

  const weeks = Math.floor(days / 7);

  if (weeks < 4) {
    return `${weeks} ${weeks === 1 ? "week" : "weeks"} ago`;
  }

  const months = Math.floor(days / 30);

  if (months < 12) {
    return `${months} ${months === 1 ? "month" : "months"} ago`;
  }

  const years = Math.floor(days / 365);

  return `${years} ${years === 1 ? "year" : "years"} ago`;
}

export default function PostCard({
  body,
  image,
  user,
  createdAt,
  commentsCount,
  topComment,
  sharesCount,
  likesCount,
  _id,
  comments,
  deletePost,
  getPosts,
  deleteComment,
  likes = [],
  bookmarked = false,
  isShare = false,
  sharedPost = null,
}: PostCardProps) {

  const { user: myUser } = useContext(authContext);
  const { t } = useContext(LanguageContext);

  const [liked, setLiked] = useState<boolean>(
    () => !!myUser?._id && likes.includes(myUser._id)
  );
  const [currentLikesCount, setCurrentLikesCount] = useState<number>(likesCount);
  const [isLiking, setIsLiking] = useState(false);

  const [isBookmarked, setIsBookmarked] = useState<boolean>(bookmarked);
  const [isBookmarking, setIsBookmarking] = useState(false);

  const [isShareOpen, setIsShareOpen] = useState(false);
  const [shareBody, setShareBody] = useState("");
  const [isSharing, setIsSharing] = useState(false);
  const [currentSharesCount, setCurrentSharesCount] = useState<number>(sharesCount);

  useEffect(() => {
    setLiked(!!myUser?._id && likes.includes(myUser._id));
  }, [likes, myUser?._id]);

  useEffect(() => {
    setCurrentLikesCount(likesCount);
  }, [likesCount]);

  useEffect(() => {
    setIsBookmarked(bookmarked);
  }, [bookmarked]);

  useEffect(() => {
    setCurrentSharesCount(sharesCount);
  }, [sharesCount]);

  async function handleToggleLike() {
    if (isLiking) return;
    try {
      setIsLiking(true);
      const res = await postsService.toggleLike(_id);
      const nextLiked = res.data?.liked ?? !liked;
      setLiked(nextLiked);
      setCurrentLikesCount(
        typeof res.data?.likesCount === "number"
          ? res.data.likesCount
          : currentLikesCount + (nextLiked ? 1 : -1)
      );
    } catch (err) {
      console.log(err);
    } finally {
      setIsLiking(false);
    }
  }

  async function handleToggleBookmark() {
    if (isBookmarking) return;
    try {
      setIsBookmarking(true);
      const res = await postsService.toggleBookmark(_id);
      const nextBookmarked = res.data?.bookmarked ?? !isBookmarked;
      setIsBookmarked(nextBookmarked);
      addToast({
        title: "Success",
        description: nextBookmarked ? "Post saved" : "Post removed from saved",
        color: "success",
      });
      await getPosts?.();
    } catch (err) {
      console.log(err);
    } finally {
      setIsBookmarking(false);
    }
  }

  async function handleSharePost() {
    try {
      setIsSharing(true);
      await postsService.sharePost(_id, shareBody);
      setCurrentSharesCount((c) => c + 1);
      setShareBody("");
      setIsShareOpen(false);
      addToast({
        title: "Success",
        description: "Post shared successfully",
        color: "success",
      });
      await getPosts?.();
    } catch (err) {
      console.log(err);
      addToast({
        title: "Error",
        description: "Could not share post",
        color: "danger",
      });
    } finally {
      setIsSharing(false);
    }
  }


  const [commentContent, setCommentContent] = useState("");
  const [isloading, setIsloading] = useState(false)

  // Comment edit states
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [commentDraft, setCommentDraft] = useState("");
  const [isSavingComment, setIsSavingComment] = useState(false);

  async function createComment() {
    if (!commentContent.trim() || isloading) return
    setIsloading(true)
    try {
      await commentsService.createComment(_id, commentContent.trim())
      setCommentContent("")
      await getPosts?.()
    } catch (err: unknown) {
      console.log(err)
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message ?? "Could not add comment"
      addToast({
        title: "Error",
        description: msg,
        color: "danger",
      })
    } finally {
      setIsloading(false)
    }
  }

  // Start editing a comment
  function startEditComment(comment: Comment) {
    setEditingCommentId(comment._id);
    setCommentDraft(comment.content);
  }

  // Cancel editing a comment
  function cancelEditComment() {
    setEditingCommentId(null);
    setCommentDraft("");
  }

  // Save the edited comment
  async function saveComment(commentId: string) {
    const content = commentDraft.trim();

    if (!content) return;

    try {
      setIsSavingComment(true);
      await commentsService.updateComment(_id, commentId, content);
      cancelEditComment();
      await getPosts?.();
    } catch (err) {
      console.log(err);
      addToast({
        title: "Error",
        description: "could not update the comment",
        color: "danger",
      });
    } finally {
      setIsSavingComment(false);
    }
  }

  const formattedDate = getTimeAgo(createdAt);

  // Edit States
  const [isEditing, setIsEditing] = useState(false);
  const [editBody, setEditBody] = useState(body);
  const [editImage, setEditImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState(image);
  const [isUpdating, setIsUpdating] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Open Edit Form
  function handleEdit() {
    setEditBody(body);
    setEditImage(null);
    setImagePreview(image);
    setIsEditing(true);
  }

  // Select New Image
  function handleImageChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.currentTarget.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      e.currentTarget.value = "";
      return;
    }

    setEditImage(file);
    setImagePreview(URL.createObjectURL(file));
  }

  // Remove Image
  function handleRemoveImage() {
    setEditImage(null);
    setImagePreview("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  // Cancel Edit
  function handleCancelEdit() {
    setEditBody(body);
    setEditImage(null);
    setImagePreview(image);
    setIsEditing(false);
  }

  // Update Post
  async function handleUpdatePost() {
    if (!editBody.trim() && !imagePreview) return;

    const token = localStorage.getItem("token");

    if (!token) return;

    const formData = new FormData();

    if (editBody.trim()) {
      formData.append("body", editBody.trim());
    }

    if (editImage) {
      formData.append("image", editImage);
    }

    try {
      setIsUpdating(true);

      await axios.put(
        `${baseUrl}/posts/${_id}`,
        formData,
        {
          headers: {
            token: token,
          },
        }
      );

      setIsEditing(false);

      window.location.reload();

    } catch (err: unknown) {
      console.log(err);
    } finally {
      setIsUpdating(false);
    }
  }

  // Renders one comment (used by both the feed's top comment and the details page list)
  function renderComment(comment: Comment) {
    const isOwner = comment.commentCreator._id === myUser?._id;
    const isEditingThis = editingCommentId === comment._id;

    return (
      <div className="flex items-start gap-3 pt-1">
        <Avatar
          src={comment.commentCreator.photo}
          name={comment.commentCreator.name}
          className="w-10 h-10 shrink-0"
        />

        <div className="bg-gray-100 dark:bg-slate-800 rounded-xl px-4 py-3 flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-900 dark:text-slate-100 mb-1">
            {comment.commentCreator.name}
          </p>

          {isEditingThis ? (
            <div className="space-y-2">
              <Textarea
                value={commentDraft}
                onValueChange={setCommentDraft}
                minRows={2}
                variant="bordered"
                autoFocus
              />

              <div className="flex justify-end gap-2">
                <Button
                  size="sm"
                  variant="flat"
                  onPress={cancelEditComment}
                  isDisabled={isSavingComment}
                >
                  {t("cancel")}
                </Button>

                <Button
                  size="sm"
                  color="primary"
                  onPress={() => saveComment(comment._id)}
                  isLoading={isSavingComment}
                  isDisabled={!commentDraft.trim()}
                >
                  {t("save")}
                </Button>
              </div>
            </div>
          ) : (
            <p className="text-sm text-gray-600 dark:text-slate-300 leading-6 wrap-break-word">
              {comment.content}
            </p>
          )}
        </div>

        {isOwner && !isEditingThis && (
          <Dropdown placement="bottom-end">
            <DropdownTrigger>
              <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition">
                <MoreHorizontal size={22} className="text-gray-600 dark:text-slate-400" />
              </button>
            </DropdownTrigger>

            <DropdownMenu aria-label="Comment Actions">
              <DropdownItem
                color="warning"
                key="edit"
                startContent={<Edit2 size={13} />}
                onPress={() => startEditComment(comment)}
              >
                {t("edit")}
              </DropdownItem>

              <DropdownItem
                key="delete"
                className="text-danger"
                color="danger"
                startContent={<Trash size={13} />}
                onPress={() => deleteComment?.(_id, comment._id)}
              >
                {t("delete")}
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        )}
      </div>
    );
  }

  return (
    <Card className="w-full max-w-2xl mx-auto bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 shadow-sm rounded-2xl">

      {/* Header */}
      <CardHeader className="flex justify-between items-center gap-2 px-4 sm:px-5 pt-4 sm:pt-5 pb-3">

        <Link
          to={user._id === myUser?._id ? "/profile" : `/profile/${user._id}`}
          className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3"
        >
          <Avatar
            src={user.photo}
            name={user.name}
            className="h-10 w-10 sm:h-12 sm:w-12 shrink-0"
          />

          <div className="min-w-0">
            <h3 className="truncate font-semibold text-gray-900 dark:text-slate-100 text-sm hover:underline">
              {user.name}
            </h3>

            <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-slate-400">
              <span className="truncate">@{user.username}</span>
              <span>·</span>
              <span className="shrink-0">{formattedDate}</span>
            </div>
          </div>
        </Link>

        {/* More Dropdown */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          {isBookmarked && (
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 dark:bg-blue-950/60 px-2.5 py-1 text-[11px] font-semibold text-blue-600 dark:text-blue-400">
              <Bookmark size={12} className="fill-blue-600 dark:fill-blue-400" />
              {t("savedBadge")}
            </span>
          )}

          <Dropdown placement="bottom-end">
            <DropdownTrigger>
              <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition">
                <MoreHorizontal size={22} className="text-gray-600 dark:text-slate-400" />
              </button>
            </DropdownTrigger>

            {user._id === myUser?._id ? (
              <DropdownMenu aria-label="Post Actions">
                <DropdownItem
                  key="bookmark"
                  startContent={<Bookmark size={13} />}
                  onPress={handleToggleBookmark}
                >
                  {isBookmarked ? t("unsavePost") : t("savePost")}
                </DropdownItem>

                <DropdownItem
                  color="warning"
                  key="edit"
                  startContent={<Edit2 size={13} />}
                  onPress={handleEdit}
                >
                  {t("edit")}
                </DropdownItem>

                <DropdownItem
                  key="delete"
                  className="text-danger"
                  color="danger"
                  startContent={<Trash size={13} />}
                  onPress={() => deletePost?.(_id)}
                >
                  {t("delete")}
                </DropdownItem>
              </DropdownMenu>
            ) : (
              <DropdownMenu aria-label="Post Actions">
                <DropdownItem
                  key="bookmark"
                  startContent={<Bookmark size={13} />}
                  onPress={handleToggleBookmark}
                >
                  {isBookmarked ? t("unsavePost") : t("savePost")}
                </DropdownItem>
              </DropdownMenu>
            )}
          </Dropdown>
        </div>

      </CardHeader>

      {/* Post Content */}
      <CardBody className="px-4 sm:px-5 pt-1 pb-3 gap-4">

        {isEditing ? (

          /* Edit Form */
          <div className="space-y-4">

            <Textarea
              value={editBody}
              onValueChange={setEditBody}
              placeholder={t("whatsOnMindPlaceholder")}
              minRows={3}
              variant="bordered"
            />

            {/* Image Preview */}
            {imagePreview && (
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="Post preview"
                  className="w-full max-h-80 object-cover rounded-xl"
                />

                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="absolute top-2 right-2 bg-black/60 text-white rounded-full p-2 hover:bg-black/80"
                >
                  <X size={18} />
                </button>
              </div>
            )}

            {/* Image Upload */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 text-gray-600 hover:text-blue-600"
            >
              <ImagePlus size={20} />
              <span className="text-sm font-medium">{t("changePhoto")}</span>
            </button>

            {/* Edit Actions */}
            <div className="flex justify-end gap-3">

              <Button
                variant="flat"
                color="default"
                onPress={handleCancelEdit}
                isDisabled={isUpdating}
              >
                {t("cancel")}
              </Button>

              <Button
                color="primary"
                onPress={handleUpdatePost}
                isLoading={isUpdating}
                isDisabled={!editBody.trim() && !imagePreview}
              >
                {t("saveChanges")}
              </Button>

            </div>

          </div>

        ) : (

          /* Normal Post */
          <>
            {body && (
              <p className="text-gray-800 dark:text-slate-200 text-sm leading-7 whitespace-pre-line">
                {body}
              </p>
            )}

            {image && (
              <div className="overflow-hidden rounded-xl border border-gray-100 dark:border-slate-800">
                <img
                  src={image}
                  alt="Post"
                  className={`w-full ${!comments ? "max-h-112.5 object-cover" : ""}`}
                />
              </div>
            )}

            {isShare && sharedPost && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/60 p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Avatar
                      src={sharedPost.user.photo}
                      name={sharedPost.user.name}
                      className="h-8 w-8"
                    />
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                        {sharedPost.user.name}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        @{sharedPost.user.username}
                      </p>
                    </div>
                  </div>
                  <Link
                    to={`/${sharedPost._id}`}
                    className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    {t("originalPost")}
                  </Link>
                </div>
                {sharedPost.body && (
                  <p className="text-xs text-slate-700 dark:text-slate-300 whitespace-pre-line">
                    {sharedPost.body}
                  </p>
                )}
                {sharedPost.image && (
                  <img
                    src={sharedPost.image}
                    alt="Shared post"
                    className="max-h-64 w-full rounded-lg object-cover"
                  />
                )}
              </div>
            )}

            {/* Counts */}
            <div className="flex justify-between items-center text-xs text-gray-500 dark:text-slate-400 py-2">

              <span className="flex items-center gap-1">
                <Heart size={15} className="text-red-500" />
                {currentLikesCount} {t("likes")}
              </span>

              <div className="flex gap-3">
                <span>{commentsCount} {t("comments")}</span>
                <span>{currentSharesCount} {t("shares")}</span>
              </div>

            </div>

            <Divider />

            {/* Actions */}
            <div className="grid grid-cols-3 gap-1 sm:gap-2 place-items-center">

              <button
                type="button"
                disabled={isLiking}
                onClick={handleToggleLike}
                className={`flex w-full items-center justify-center gap-1.5 sm:gap-2 py-2 rounded-lg transition ${
                  liked
                    ? "bg-blue-50 text-blue-600 font-semibold dark:bg-blue-950/60 dark:text-blue-400"
                    : "hover:bg-gray-100 text-gray-600 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                <Heart size={18} className={liked ? "fill-blue-600 text-blue-600 dark:fill-blue-400 dark:text-blue-400" : ""} />
                <span className="text-xs sm:text-sm font-medium">{liked ? t("liked") : t("like")}</span>
              </button>

              <Link to={"/" + _id} className="w-full text-center">
                <button className="flex w-full items-center justify-center gap-1.5 sm:gap-2 py-2 rounded-lg hover:bg-gray-100 text-gray-600 dark:text-slate-300 dark:hover:bg-slate-800 transition">
                  <MessageCircle size={18} />
                  <span className="text-xs sm:text-sm font-medium">{t("comment")}</span>
                </button>
              </Link>

              <button
                type="button"
                onClick={() => setIsShareOpen(true)}
                className="flex w-full items-center justify-center gap-1.5 sm:gap-2 py-2 rounded-lg hover:bg-gray-100 text-gray-600 dark:text-slate-300 dark:hover:bg-slate-800 transition"
              >
                <Share2 size={18} />
                <span className="text-xs sm:text-sm font-medium">{t("share")}</span>
              </button>

            </div>

            <div>
              <Divider />
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  createComment();
                }}
                className="mt-4 flex items-center gap-2"
              >
                <Input
                  value={commentContent}
                  onValueChange={setCommentContent}
                  className="flex-1"
                  placeholder={t("commentPlaceholder")}
                />
                <Button
                  type="submit"
                  size="sm"
                  isLoading={isloading}
                  isDisabled={!commentContent.trim() || isloading}
                  color="primary"
                  className="shrink-0"
                >
                  {t("comment")}
                </Button>
              </form>
            </div>

            {/* Comments (post details page) */}
            {comments &&
              comments.map((comment) => (
                <div key={comment._id}>
                  <Divider />
                  {renderComment(comment)}
                </div>
              ))
            }

            {/* Top comment (feed) */}
            {topComment && !comments && (
              <>
                <Divider />
                {renderComment(topComment)}
              </>
            )}

          </>
        )}

      </CardBody>

      <Modal isOpen={isShareOpen} onOpenChange={setIsShareOpen}>
        <ModalContent>
          <ModalHeader>{t("sharePostTitle")}</ModalHeader>
          <ModalBody>
            <Textarea
              value={shareBody}
              onValueChange={setShareBody}
              placeholder={t("sharePlaceholder")}
              variant="bordered"
              minRows={2}
            />
            <div className="rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800 p-3 text-xs text-slate-600 dark:text-slate-300">
              <p className="font-bold text-slate-900 dark:text-slate-100">{user.name}</p>
              <p className="mt-1 line-clamp-3">{body}</p>
            </div>
          </ModalBody>
          <ModalFooter>
            <Button variant="flat" onPress={() => setIsShareOpen(false)}>
              {t("cancel")}
            </Button>
            <Button
              color="primary"
              isLoading={isSharing}
              onPress={handleSharePost}
            >
              {t("shareNow")}
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Card>
  );
}
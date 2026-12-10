
import type { ChangeEvent } from "react";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { addToast } from "@heroui/react";
import { ImagePlus, X } from "lucide-react";
import { LanguageContext } from "../contexts/LanguageContext";

const baseUrl = import.meta.env.VITE_BASE_URL || "https://route-posts.routemisr.com";

type CreatePostProps = {
  onPostCreated: () => void | Promise<void>;
};

export default function CreatePost({ onPostCreated }: CreatePostProps) {
  const { t } = useContext(LanguageContext);
  const [showForm, setShowForm] = useState<boolean>(false);
  const [caption, setCaption] = useState<string>("");
  const [imgPreview, setImgPreview] = useState<string | null>(null);
  const [imgFile, setImgFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const isPostDisabled = !caption.trim() && !imgFile;

  useEffect(() => {
    return () => {
      if (imgPreview) {
        URL.revokeObjectURL(imgPreview);
      }
    };
  }, [imgPreview]);

  function handleImageChange(e: ChangeEvent<HTMLInputElement>): void {
    const file = e.currentTarget.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      e.currentTarget.value = "";
      return;
    }

    setImgFile(file);
    setImgPreview(URL.createObjectURL(file));
  }

  function removeImg(): void {
    setImgFile(null);
    setImgPreview(null);
  }

  function resetForm(): void {
    setCaption("");
    setImgFile(null);
    setImgPreview(null);
    setShowForm(false);
  }

  async function handleCreatePost(): Promise<void> {
    if (isPostDisabled) return;

    const token = localStorage.getItem("token");

    if (!token) return;

    const formData = new FormData();
    if (caption.trim()) {
      formData.append("body", caption.trim());
    }

    if (imgFile) {
      formData.append("image", imgFile);
    }

    try {
      setIsLoading(true);

      await axios.post(
        `${baseUrl}/posts`,
        formData,
        {
          headers: {
            token: token,
          },
        }
      );

      resetForm();
      await onPostCreated();
    } catch (err: unknown) {
      console.log(err);
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message ?? "Could not create post";
      addToast({
        title: "Error",
        description: msg,
        color: "danger",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="bg-white dark:bg-slate-900 dark:border dark:border-slate-800 rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-6 mb-4 sm:mb-6 max-w-2xl mx-auto w-full">

      {!showForm ? (
        <button
          onClick={() => setShowForm(true)}
          className="w-full cursor-pointer text-start text-gray-500 hover:text-gray-700 bg-gray-100 dark:bg-slate-800 dark:text-slate-400 dark:hover:text-slate-200 rounded-xl px-4 py-3 transition"
        >
          {t("whatsOnMindPrompt")}
        </button>
      ) : (
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            handleCreatePost();
          }}
        >
          {/* Caption Input */}
          <div>
            <textarea
              aria-label="Post caption"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder={t("whatsOnMindPlaceholder")}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>

          {/* Image Preview */}
          {imgPreview && (
            <div className="relative">
              <img
                src={imgPreview}
                alt="Post preview"
                className="w-full max-h-80 object-cover rounded-lg"
              />

              <button
                type="button"
                onClick={removeImg}
                className="absolute top-2 right-2 bg-black/60 text-white rounded-full p-2 hover:bg-black/80 transition"
              >
                <X size={18} />
              </button>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-between">

            <div className="flex items-center space-x-3">
              {/* Image Upload Button */}
              <label className="cursor-pointer text-gray-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 transition duration-200">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />

                <div className="flex items-center gap-2">
                  <ImagePlus size={22} />
                  <span className="text-sm font-medium">{t("photo")}</span>
                </div>
              </label>
            </div>

            <div className="flex items-center gap-3">
              {/* Cancel Button */}
              <button
                type="button"
                onClick={resetForm}
                disabled={isLoading}
                className="text-gray-600 hover:text-gray-800 dark:text-slate-400 dark:hover:text-slate-200 px-4 py-2 transition"
              >
                {t("cancel")}
              </button>

              {/* Post Button */}
              <button
                type="submit"
                disabled={isPostDisabled || isLoading}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? t("posting") : t("post")}
              </button>
            </div>

          </div>
        </form>
      )}
    </div>
  );
}

import { useQuery } from "@tanstack/react-query";
import { postsService } from "../services/postsService";

type UsePostsParams = {
  only?: "all" | "me" | "following" | "saved";
};

// بيدوّر على الـ array في الأماكن المحتملة لشكل الرد
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function extractPosts(response: any): any[] {
  const candidates = [
    response,
    response?.data,
    response?.posts,
    response?.data?.posts,
    response?.data?.bookmarks,
    response?.data?.data,
    response?.data?.data?.posts,
  ];

  return candidates.find((item) => Array.isArray(item)) ?? [];
}

export function usePosts(obj?: UsePostsParams) {
  const { data, refetch, isLoading , isFetching } = useQuery({
    queryKey: ["posts", obj],
    queryFn: () =>
      obj?.only === "saved"
        ? postsService.getBookmarks()
        : postsService.getAllPosts({ only: obj?.only }),
    select: extractPosts,
  });

  async function getPosts() {
    await refetch();
  }

  return {
    posts: data ?? [],
    getPosts,
    isLoading,
    isFetching
  };
}
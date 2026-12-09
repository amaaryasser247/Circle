export interface Pagination {
  currentPage: number;
  numberOfPages: number;
  limit: number;
  nextPage: number | null;
  total: number;
}

export interface CommentsPagination {
  currentPage: number;
  limit: number;
  total: number;
  numberOfPages: number;
}
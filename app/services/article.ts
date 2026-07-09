import request from "./request";

export const apiArticleList = (params?: {
  current?: number;
  pageSize?: number;
  published?: boolean;
}) => request.get("/article/list", { params });

export const apiArticleDetail = (slug: string) =>
  request.get(`/article/${slug}`);

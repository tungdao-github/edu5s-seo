import request from "./request";

export const apiCourseList = (params?: {
  current?: number;
  pageSize?: number;
  categoryId?: number;
  level?: number;
  searchTerm?: string;
  sortBy?: string;
}) => request.get("/course/list", { params });

export const apiCourseFeatured = () => request.get("/course/featured");

export const apiCourseDetail = (slug: string) =>
  request.get(`/course/${slug}`);

export const apiCourseCount = () =>
  request.get<{ data: number }>("/course/count");

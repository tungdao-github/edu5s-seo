import request from "./request";

export const apiReviewList = (courseId: number) =>
  request.get(`/review/course/${courseId}`);

export const apiReviewCreate = (data: {
  courseId: number;
  rating: number;
  content: string;
}) => request.post("/review", data);

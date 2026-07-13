import request from "./request";

export const apiLessonDetail = (lessonId: number) =>
  request.get(`/lesson/${lessonId}`);

export const apiLessonComplete = (lessonId: number) =>
  request.post(`/lesson/${lessonId}/complete`);

export const apiCourseProgress = (courseId: number) =>
  request.get(`/enrollment/progress/${courseId}`);

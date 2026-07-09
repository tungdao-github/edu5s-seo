import request from "./request";

export const apiMyEnrollments = () => request.get("/enrollment/my");

export const apiEnrollmentCount = () =>
  request.get<{ data: number }>("/enrollment/count");

export const apiCheckEnrolled = (courseId: number) =>
  request.get<{ data: boolean }>(`/enrollment/check/${courseId}`);

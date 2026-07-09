import request from "./request";

export const getUser = () => request.get("/user");

export const apiLogin = (data: { userName: string; password: string }) =>
  request.post("/user/login", data);

export const apiRegister = (data: object) =>
  request.post("/user/register", data);

export const apiRegisterInstructor = (data: object) =>
  request.post("/user/register-instructor", data);

export const apiUserProfile = () => request.get("/user/profile");

export const apiUserUpdateProfile = (data: object) =>
  request.put("/user/profile", data);

export const apiUserChangeAvatar = (file: File) => {
  const formData = new FormData();
  formData.append("file", file);
  return request.post("/user/update-avatar", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const apiUserChangePassword = (data: {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}) => request.post("/user/change-password", data);

export const apiUserCount = () =>
  request.get<{ data: number }>("/user/count");

export const apiInstructorList = (params?: object) =>
  request.get("/user/instructors", { params });

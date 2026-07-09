import axios from "axios";

const request = axios.create();

request.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("edu5s_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  config.baseURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5156/";
  return config;
});

request.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && typeof window !== "undefined") {
      localStorage.removeItem("edu5s_token");
      // window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default request;

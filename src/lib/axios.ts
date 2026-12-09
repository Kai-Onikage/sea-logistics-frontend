import axios from "axios";
import { getToken } from "@/lib/auth";
import { useAuthStore } from "@/store/authStore";
 
// Every successful backend response has the shape { message, data }.
export type ApiResponse<T> = { message: string; data: T };
 
// A single Axios instance for the whole application.
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});
 
// Request interceptor: adds the current token to every request.
apiClient.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.set("Authorization", `Bearer ${token}`);
  }
  return config;
});
 
apiClient.interceptors.response.use(
  (response) => {
    // The backend sends a refreshed JWT in the `token` header of every protected response.
    const refreshed: unknown = response.headers["token"];
    if (typeof refreshed === "string" && useAuthStore.getState().token) {
      useAuthStore.getState().setToken(refreshed);
    }
    return response;
  },
  (error: unknown) => {
    if (axios.isAxiosError(error)) {
      console.error("API Error:", error.response?.data ?? error.message);
      // 401: the token is missing, invalid or expired, so the user has to log in again
      const isLoginPage = window.location.pathname === "/login";
      if (error.response?.status === 401 && !isLoginPage) {
        useAuthStore.getState().logout();
        window.location.assign("/login");
      }
    }
    return Promise.reject(
      error instanceof Error ? error : new Error("Unknown API error")
    );
  }
);
 
export default apiClient;

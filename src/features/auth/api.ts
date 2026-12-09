import { useMutation, type UseMutationResult } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import type { LoginFormData } from "@/features/auth/schema";
import apiClient, { type ApiResponse } from "@/lib/axios";
import { useAuthStore } from "@/store/authStore";
 
// POST /auth/login returns the JWT in `data`
const login = async (credentials: LoginFormData): Promise<string> => {
  const response = await apiClient.post<ApiResponse<string>>(
    "/auth/login",
    credentials
  );
  return response.data.data;
};
 
export const useLogin = (): UseMutationResult<string, Error, LoginFormData> => {
  const navigate = useNavigate();
  const setToken = useAuthStore((state) => state.setToken);
 
  return useMutation({
    mutationFn: login,
    onSuccess: async (token) => {
      setToken(token);
      await navigate({ to: "/orders" });
    },
  });
};

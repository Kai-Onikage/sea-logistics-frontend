import { create } from "zustand";
import { persist } from "zustand/middleware";
 
type AuthState = {
  token: string | null;
  setToken: (token: string) => void;
  logout: () => void;
};
 
// The JWT is kept in memory and in localStorage ("auth" key), so a page reload does not log the user out.
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      setToken: (token): void => {
        // the backend sends "Bearer <jwt>", the store keeps only the jwt
        set({ token: token.replace(/^Bearer\s+/, "") });
      },
      logout: (): void => {
        set({ token: null });
      },
    }),
    { name: "auth" }
  )
);

import { redirect } from "@tanstack/react-router";
import { useAuthStore } from "@/store/authStore";
 
// Token from the login form (Zustand) or, as a fallback, the token from .env.local (basic task).
// "Bearer " is removed if it was pasted together with the token: axios adds it itself.
export const getToken = (): string | null => {
  const token =
    useAuthStore.getState().token ?? import.meta.env.VITE_API_AUTH_TOKEN;
  return token ? token.replace(/^Bearer\s+/, "") : null;
};
 
// Used in `beforeLoad` of protected routes: no token means redirect to the login page.
export const requireAuth = (): void => {
  if (!getToken()) {
    // eslint-disable-next-line @typescript-eslint/only-throw-error -- this is how TanStack Router redirects
    throw redirect({ to: "/login" });
  }
};

import { Link, Outlet, useNavigate } from "@tanstack/react-router";
import type { FunctionComponent } from "@/common/types";
import { useAuthStore } from "@/store/authStore";
 
const linkClass = "rounded px-3 py-1 hover:bg-blue-700";
 
export const AppLayout = (): FunctionComponent => {
  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();
 
  return (
    <div>
      <nav className="flex items-center gap-2 bg-blue-600 p-3 text-white">
        <span className="mr-4 font-bold">Морські вантажоперевезення</span>
        <Link className={linkClass} to="/clients">
          Клієнти
        </Link>
        <Link className={linkClass} to="/orders">
          Замовлення
        </Link>
        <span className="flex-1" />
        {token ? (
          <button
            className={linkClass}
            type="button"
            onClick={async () => {
              logout();
              await navigate({ to: "/login" });
            }}
          >
            Вийти
          </button>
        ) : (
          <Link className={linkClass} to="/login">
            Увійти
          </Link>
        )}
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
};

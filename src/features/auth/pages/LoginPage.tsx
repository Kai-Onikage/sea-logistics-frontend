import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { FunctionComponent } from "@/common/types";
import { useLogin } from "@/features/auth/api";
import { loginSchema, type LoginFormData } from "@/features/auth/schema";
import { getErrorMessage } from "@/lib/errors";
 
export const LoginPage = (): FunctionComponent => {
  const loginMutation = useLogin();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({ resolver: zodResolver(loginSchema) });
 
  return (
    <div className="p-4">
      <h1 className="mb-4 text-2xl font-bold">Вхід</h1>
      <form
        noValidate
        className="max-w-sm space-y-4"
        onSubmit={handleSubmit((data) => {
          loginMutation.mutate(data);
        })}
      >
        <div>
          <label className="block font-medium" htmlFor="email">
            Email
          </label>
          <input
            className="w-full rounded border p-2"
            id="email"
            type="email"
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label className="block font-medium" htmlFor="password">
            Пароль
          </label>
          <input
            className="w-full rounded border p-2"
            id="password"
            type="password"
            {...register("password")}
          />
          {errors.password && (
            <p className="mt-1 text-sm text-red-500">
              {errors.password.message}
            </p>
          )}
        </div>
 
        {loginMutation.isError && (
          <p className="rounded bg-red-100 p-2 text-red-700">
            {getErrorMessage(loginMutation.error)}
          </p>
        )}
 
        <button
          className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 disabled:bg-gray-400"
          disabled={loginMutation.isPending}
          type="submit"
        >
          {loginMutation.isPending ? "Вхід..." : "Увійти"}
        </button>
      </form>
    </div>
  );
};

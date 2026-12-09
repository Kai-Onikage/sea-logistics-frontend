import { z } from "zod";
 
export const loginSchema = z.object({
  email: z.email("Некоректний email"),
  password: z.string().min(1, "Введіть пароль"),
});
 
export type LoginFormData = z.infer<typeof loginSchema>;

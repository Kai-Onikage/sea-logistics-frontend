import { z } from "zod";
 
export const clientSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Вкажіть назву клієнта")
    .max(100, "Не більше 100 символів"),
  contactPerson: z
    .string()
    .trim()
    .min(1, "Вкажіть контактну особу")
    .max(100, "Не більше 100 символів"),
  phone: z
    .string()
    .trim()
    .regex(/^\+[0-9]{10,14}$/, "Телефон: + і від 10 до 14 цифр"),
  email: z
    .string()
    .trim()
    .max(255, "Не більше 255 символів")
    .pipe(z.email("Некоректний email")),
  country: z
    .string()
    .trim()
    .min(1, "Вкажіть країну")
    .max(60, "Не більше 60 символів"),
  address: z
    .string()
    .trim()
    .min(1, "Вкажіть адресу")
    .max(200, "Не більше 200 символів"),
});
 
export type ClientFormData = z.infer<typeof clientSchema>;

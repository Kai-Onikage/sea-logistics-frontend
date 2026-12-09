import { z } from "zod";
 
const requiredId = (message: string): z.ZodNumber =>
  z.number({ error: message }).int(message).positive(message);
 
export const orderSchema = z.object({
  clientId: requiredId("Оберіть клієнта"),
  statusId: requiredId("Оберіть статус"),
  employeeId: requiredId("Оберіть співробітника"),
  orderDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Вкажіть дату замовлення"),
});
 
export type OrderFormData = z.infer<typeof orderSchema>;

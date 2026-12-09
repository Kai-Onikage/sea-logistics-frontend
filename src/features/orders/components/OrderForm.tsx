import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { FunctionComponent } from "@/common/types";
import { useClients } from "@/features/clients/api";
import { useOrderLookups } from "@/features/orders/api";
import { orderSchema, type OrderFormData } from "@/features/orders/schema";
 
type OrderFormProps = {
  initialValues?: OrderFormData;
  submitLabel: string;
  isSubmitting: boolean;
  serverError: string | null;
  onSubmit: (data: OrderFormData) => void;
};
 
const today = (): string => new Date().toISOString().slice(0, 10);
 
export const OrderForm = ({
  initialValues,
  submitLabel,
  isSubmitting,
  serverError,
  onSubmit,
}: OrderFormProps): FunctionComponent => {
  const { data: clients, isLoading: clientsLoading } = useClients();
  const { data: lookups, isLoading: lookupsLoading } = useOrderLookups();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<OrderFormData>({
    resolver: zodResolver(orderSchema),
    // an empty select returns NaN, which Zod reports as "choose a value"
    defaultValues: initialValues ?? { orderDate: today() },
  });
 
  if (clientsLoading || lookupsLoading) {
    return <div className="animate-pulse">Завантаження списків...</div>;
  }
 
  return (
    <form
      noValidate
      className="max-w-xl space-y-4"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div>
        <label className="block font-medium" htmlFor="clientId">
          Клієнт
        </label>
        <select
          className="w-full rounded border p-2"
          id="clientId"
          {...register("clientId", { valueAsNumber: true })}
        >
          <option value="">— оберіть —</option>
          {clients?.map((client) => (
            <option key={client.id} value={client.id}>
              {client.name}
            </option>
          ))}
        </select>
        {errors.clientId && (
          <p className="mt-1 text-sm text-red-500">{errors.clientId.message}</p>
        )}
      </div>
 
      <div>
        <label className="block font-medium" htmlFor="statusId">
          Статус замовлення
        </label>
        <select
          className="w-full rounded border p-2"
          id="statusId"
          {...register("statusId", { valueAsNumber: true })}
        >
          <option value="">— оберіть —</option>
          {lookups?.statuses.map((status) => (
            <option key={status.id} value={status.id}>
              {status.name}
            </option>
          ))}
        </select>
        {errors.statusId && (
          <p className="mt-1 text-sm text-red-500">{errors.statusId.message}</p>
        )}
      </div>
 
      <div>
        <label className="block font-medium" htmlFor="employeeId">
          Відповідальний співробітник
        </label>
        <select
          className="w-full rounded border p-2"
          id="employeeId"
          {...register("employeeId", { valueAsNumber: true })}
        >
          <option value="">— оберіть —</option>
          {lookups?.employees.map((employee) => (
            <option key={employee.id} value={employee.id}>
              {employee.fullName}
            </option>
          ))}
        </select>
        {errors.employeeId && (
          <p className="mt-1 text-sm text-red-500">
            {errors.employeeId.message}
          </p>
        )}
      </div>
 
      <div>
        <label className="block font-medium" htmlFor="orderDate">
          Дата замовлення
        </label>
        <input
          className="w-full rounded border p-2"
          id="orderDate"
          type="date"
          {...register("orderDate")}
        />
        {errors.orderDate && (
          <p className="mt-1 text-sm text-red-500">
            {errors.orderDate.message}
          </p>
        )}
      </div>
 
      {serverError && (
        <p className="rounded bg-red-100 p-2 text-red-700">{serverError}</p>
      )}
 
      <button
        className="rounded bg-green-500 px-4 py-2 text-white hover:bg-green-600 disabled:bg-gray-400"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? "Збереження..." : submitLabel}
      </button>
    </form>
  );
};

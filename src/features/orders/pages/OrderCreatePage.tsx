import type { FunctionComponent } from "@/common/types";
import { useCreateOrder } from "@/features/orders/api";
import { OrderForm } from "@/features/orders/components/OrderForm";
import { getErrorMessage } from "@/lib/errors";
 
export const OrderCreatePage = (): FunctionComponent => {
  const createOrderMutation = useCreateOrder();
 
  return (
    <div className="p-4">
      <h1 className="mb-4 text-2xl font-bold">Нове замовлення</h1>
      <OrderForm
        isSubmitting={createOrderMutation.isPending}
        submitLabel="Створити"
        serverError={
          createOrderMutation.isError
            ? getErrorMessage(createOrderMutation.error)
            : null
        }
        onSubmit={(data) => {
          createOrderMutation.mutate(data);
        }}
      />
    </div>
  );
};

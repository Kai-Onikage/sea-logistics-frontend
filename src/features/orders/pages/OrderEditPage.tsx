import { useParams } from "@tanstack/react-router";
import type { FunctionComponent } from "@/common/types";
import { useOrder, useUpdateOrder } from "@/features/orders/api";
import { OrderForm } from "@/features/orders/components/OrderForm";
import { getErrorMessage } from "@/lib/errors";
 
export const OrderEditPage = (): FunctionComponent => {
  const { orderId } = useParams({ from: "/orders/$orderId" });
  const id = Number(orderId);
  const { data: order, isLoading, isError } = useOrder(id);
  const updateOrderMutation = useUpdateOrder();
 
  if (isLoading) {
    return <div className="animate-pulse p-4">Завантаження замовлення...</div>;
  }
 
  if (isError || !order) {
    return <div className="p-4 text-red-600">Замовлення не знайдено.</div>;
  }
 
  return (
    <div className="p-4">
      <h1 className="mb-4 text-2xl font-bold">
        Замовлення №{order.id} — {order.client.name}
      </h1>
      <OrderForm
        isSubmitting={updateOrderMutation.isPending}
        submitLabel="Зберегти зміни"
        initialValues={{
          clientId: order.client.id,
          statusId: order.status.id,
          employeeId: order.employee.id,
          orderDate: order.orderDate,
        }}
        serverError={
          updateOrderMutation.isError
            ? getErrorMessage(updateOrderMutation.error)
            : null
        }
        onSubmit={(data) => {
          updateOrderMutation.mutate({ id, data });
        }}
      />
 
      <h2 className="mb-2 mt-8 text-xl font-bold">Позиції замовлення</h2>
      {order.items?.length ? (
        <table className="min-w-full bg-white">
          <thead>
            <tr className="text-left">
              <th className="border-b px-4 py-2">Вантаж</th>
              <th className="border-b px-4 py-2">Тип</th>
              <th className="border-b px-4 py-2">Рейс</th>
              <th className="border-b px-4 py-2">Вага, т</th>
              <th className="border-b px-4 py-2">Об’єм, м³</th>
              <th className="border-b px-4 py-2">Вартість</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item) => (
              <tr key={item.id}>
                <td className="border-b px-4 py-2">{item.cargoName}</td>
                <td className="border-b px-4 py-2">{item.cargoType}</td>
                <td className="border-b px-4 py-2">
                  №{item.voyageId} ({item.departureDate} → {item.arrivalDate})
                </td>
                <td className="border-b px-4 py-2">{item.weight}</td>
                <td className="border-b px-4 py-2">{item.volume}</td>
                <td className="border-b px-4 py-2">{item.cost}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>У замовленні ще немає позицій.</p>
      )}
      {order.totalCost !== undefined && (
        <p className="mt-2 font-bold">Загальна вартість: {order.totalCost}</p>
      )}
    </div>
  );
};

import { Link } from "@tanstack/react-router";
import type { FunctionComponent } from "@/common/types";
import { useDeleteOrder, useOrders } from "@/features/orders/api";
import { getErrorMessage } from "@/lib/errors";
 
export const OrdersListPage = (): FunctionComponent => {
  const { data: orders, isLoading, isError, error } = useOrders();
  const deleteOrderMutation = useDeleteOrder();
 
  const handleDelete = (id: number): void => {
    if (window.confirm("Видалити це замовлення разом з його позиціями?")) {
      deleteOrderMutation.mutate(id);
    }
  };
 
  if (isLoading) {
    return <div className="animate-pulse p-4">Завантаження...</div>;
  }
 
  if (isError) {
    return (
      <div className="p-4 text-red-600">
        Помилка завантаження замовлень: {getErrorMessage(error)}
      </div>
    );
  }
 
  return (
    <div className="p-4">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Замовлення</h1>
        <Link
          className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
          to="/orders/new"
        >
          Створити замовлення
        </Link>
      </div>
 
      {deleteOrderMutation.isError && (
        <p className="mb-4 rounded bg-red-100 p-2 text-red-700">
          {getErrorMessage(deleteOrderMutation.error)}
        </p>
      )}
 
      <table className="min-w-full bg-white">
        <thead>
          <tr className="text-left">
            <th className="border-b px-4 py-2">№</th>
            <th className="border-b px-4 py-2">Дата</th>
            <th className="border-b px-4 py-2">Клієнт</th>
            <th className="border-b px-4 py-2">Статус</th>
            <th className="border-b px-4 py-2">Співробітник</th>
            <th className="border-b px-4 py-2 text-center">Дії</th>
          </tr>
        </thead>
        <tbody>
          {orders?.map((order) => (
            <tr key={order.id}>
              <td className="border-b px-4 py-2">{order.id}</td>
              <td className="border-b px-4 py-2">{order.orderDate}</td>
              <td className="border-b px-4 py-2">{order.client.name}</td>
              <td className="border-b px-4 py-2">{order.status.name}</td>
              <td className="border-b px-4 py-2">{order.employee.fullName}</td>
              <td className="border-b px-4 py-2 text-center">
                <Link
                  className="mr-4 text-indigo-600 hover:text-indigo-900"
                  params={{ orderId: String(order.id) }}
                  to="/orders/$orderId"
                >
                  Відкрити
                </Link>
                <button
                  className="text-red-600 hover:text-red-900 disabled:opacity-50"
                  disabled={deleteOrderMutation.isPending}
                  type="button"
                  onClick={() => {
                    handleDelete(order.id);
                  }}
                >
                  Видалити
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

import { Link } from "@tanstack/react-router";
import type { FunctionComponent } from "@/common/types";
import { useClients, useDeleteClient } from "@/features/clients/api";
import { getErrorMessage } from "@/lib/errors";
 
export const ClientsListPage = (): FunctionComponent => {
  const { data: clients, isLoading, isError, error } = useClients();
  const deleteClientMutation = useDeleteClient();
 
  const handleDelete = (id: number): void => {
    if (window.confirm("Видалити цього клієнта?")) {
      deleteClientMutation.mutate(id);
    }
  };
 
  if (isLoading) {
    return <div className="animate-pulse p-4">Завантаження...</div>;
  }
 
  if (isError) {
    return (
      <div className="p-4 text-red-600">
        Помилка завантаження клієнтів: {getErrorMessage(error)}
      </div>
    );
  }
 
  return (
    <div className="p-4">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Клієнти</h1>
        <Link
          className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
          to="/clients/new"
        >
          Створити клієнта
        </Link>
      </div>
 
      {deleteClientMutation.isError && (
        <p className="mb-4 rounded bg-red-100 p-2 text-red-700">
          {getErrorMessage(deleteClientMutation.error)}
        </p>
      )}
 
      <table className="min-w-full bg-white">
        <thead>
          <tr className="text-left">
            <th className="border-b px-4 py-2">Назва</th>
            <th className="border-b px-4 py-2">Контактна особа</th>
            <th className="border-b px-4 py-2">Email</th>
            <th className="border-b px-4 py-2">Країна</th>
            <th className="border-b px-4 py-2 text-center">Дії</th>
          </tr>
        </thead>
        <tbody>
          {clients?.map((client) => (
            <tr key={client.id}>
              <td className="border-b px-4 py-2">{client.name}</td>
              <td className="border-b px-4 py-2">{client.contactPerson}</td>
              <td className="border-b px-4 py-2">{client.email}</td>
              <td className="border-b px-4 py-2">{client.country}</td>
              <td className="border-b px-4 py-2 text-center">
                <Link
                  className="mr-4 text-indigo-600 hover:text-indigo-900"
                  params={{ clientId: String(client.id) }}
                  to="/clients/$clientId"
                >
                  Редагувати
                </Link>
                <button
                  className="text-red-600 hover:text-red-900 disabled:opacity-50"
                  disabled={deleteClientMutation.isPending}
                  type="button"
                  onClick={() => {
                    handleDelete(client.id);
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

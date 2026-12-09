import { useParams } from "@tanstack/react-router";
import type { FunctionComponent } from "@/common/types";
import { useClient, useUpdateClient } from "@/features/clients/api";
import { ClientForm } from "@/features/clients/components/ClientForm";
import { getErrorMessage } from "@/lib/errors";
 
export const ClientEditPage = (): FunctionComponent => {
  const { clientId } = useParams({ from: "/clients/$clientId" });
  const id = Number(clientId);
  const { data: client, isLoading, isError } = useClient(id);
  const updateClientMutation = useUpdateClient();
 
  if (isLoading) {
    return <div className="animate-pulse p-4">Завантаження клієнта...</div>;
  }
 
  if (isError || !client) {
    return <div className="p-4 text-red-600">Клієнта не знайдено.</div>;
  }
 
  return (
    <div className="p-4">
      <h1 className="mb-4 text-2xl font-bold">Редагування: {client.name}</h1>
      {/* the form is rendered after the data has arrived, so the fields start with the real values */}
      <ClientForm
        isSubmitting={updateClientMutation.isPending}
        submitLabel="Зберегти зміни"
        initialValues={{
          name: client.name,
          contactPerson: client.contactPerson,
          phone: client.phone,
          email: client.email,
          country: client.country,
          address: client.address,
        }}
        serverError={
          updateClientMutation.isError
            ? getErrorMessage(updateClientMutation.error)
            : null
        }
        onSubmit={(data) => {
          updateClientMutation.mutate({ id, data });
        }}
      />
    </div>
  );
};

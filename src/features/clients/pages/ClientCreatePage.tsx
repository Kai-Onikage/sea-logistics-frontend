import type { FunctionComponent } from "@/common/types";
import { useCreateClient } from "@/features/clients/api";
import { ClientForm } from "@/features/clients/components/ClientForm";
import { getErrorMessage } from "@/lib/errors";
 
export const ClientCreatePage = (): FunctionComponent => {
  const createClientMutation = useCreateClient();
 
  return (
    <div className="p-4">
      <h1 className="mb-4 text-2xl font-bold">Новий клієнт</h1>
      <ClientForm
        isSubmitting={createClientMutation.isPending}
        submitLabel="Створити"
        serverError={
          createClientMutation.isError
            ? getErrorMessage(createClientMutation.error)
            : null
        }
        onSubmit={(data) => {
          createClientMutation.mutate(data);
        }}
      />
    </div>
  );
};

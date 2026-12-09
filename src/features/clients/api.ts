import {
  useMutation,
  useQuery,
  useQueryClient,
  type UseMutationResult,
  type UseQueryResult,
} from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import apiClient, { type ApiResponse } from "@/lib/axios";
import type { ClientFormData } from "@/features/clients/schema";
import type { Client } from "@/features/clients/types";
 
// Functions of the API requests. The backend wraps the result into { message, data }, so we return `data.data`.
const getClients = async (): Promise<Array<Client>> => {
  const response = await apiClient.get<ApiResponse<Array<Client>>>("/clients");
  return response.data.data;
};
 
const getClientById = async (id: number): Promise<Client> => {
  const response = await apiClient.get<ApiResponse<Client>>(`/clients/${id}`);
  return response.data.data;
};
 
const createClient = async (newClient: ClientFormData): Promise<Client> => {
  const response = await apiClient.post<ApiResponse<Client>>(
    "/clients",
    newClient
  );
  return response.data.data;
};
 
const updateClient = async ({
  id,
  data,
}: {
  id: number;
  data: ClientFormData;
}): Promise<Client> => {
  const response = await apiClient.put<ApiResponse<Client>>(
    `/clients/${id}`,
    data
  );
  return response.data.data;
};
 
const deleteClient = async (id: number): Promise<void> => {
  await apiClient.delete(`/clients/${id}`);
};
 
// Hooks for the components
export const useClients = (): UseQueryResult<Array<Client>> =>
  useQuery({ queryKey: ["clients"], queryFn: getClients });
 
export const useClient = (id: number): UseQueryResult<Client> =>
  useQuery({ queryKey: ["clients", id], queryFn: () => getClientById(id) });
 
export const useCreateClient = (): UseMutationResult<
  Client,
  Error,
  ClientFormData
> => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
 
  return useMutation({
    mutationFn: createClient,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["clients"] });
      await navigate({ to: "/clients" });
    },
  });
};
 
export const useUpdateClient = (): UseMutationResult<
  Client,
  Error,
  { id: number; data: ClientFormData }
> => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
 
  return useMutation({
    mutationFn: updateClient,
    onSuccess: async (updatedClient) => {
      queryClient.setQueryData(["clients", updatedClient.id], updatedClient);
      // the orders contain the nested client, so their cache is outdated as well
      await queryClient.invalidateQueries({ queryKey: ["clients"] });
      await queryClient.invalidateQueries({ queryKey: ["orders"] });
      await navigate({ to: "/clients" });
    },
  });
};
 
export const useDeleteClient = (): UseMutationResult<void, Error, number> => {
  const queryClient = useQueryClient();
 
  return useMutation({
    mutationFn: deleteClient,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["clients"] });
    },
  });
};

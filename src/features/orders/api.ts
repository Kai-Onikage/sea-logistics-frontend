import {
  useMutation,
  useQuery,
  useQueryClient,
  type UseMutationResult,
  type UseQueryResult,
} from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import apiClient, { type ApiResponse } from "@/lib/axios";
import type { OrderFormData } from "@/features/orders/schema";
import type { Order, OrderLookups } from "@/features/orders/types";
 
const getOrders = async (): Promise<Array<Order>> => {
  const response = await apiClient.get<ApiResponse<Array<Order>>>("/orders");
  return response.data.data;
};
 
const getOrderById = async (id: number): Promise<Order> => {
  const response = await apiClient.get<ApiResponse<Order>>(`/orders/${id}`);
  return response.data.data;
};
 
const createOrder = async (newOrder: OrderFormData): Promise<Order> => {
  const response = await apiClient.post<ApiResponse<Order>>(
    "/orders",
    newOrder
  );
  return response.data.data;
};
 
const updateOrder = async ({
  id,
  data,
}: {
  id: number;
  data: OrderFormData;
}): Promise<Order> => {
  const response = await apiClient.put<ApiResponse<Order>>(
    `/orders/${id}`,
    data
  );
  return response.data.data;
};
 
const deleteOrder = async (id: number): Promise<void> => {
  await apiClient.delete(`/orders/${id}`);
};
 
// statuses and employees for the drop-down lists of the order form
const getOrderLookups = async (): Promise<OrderLookups> => {
  const response = await apiClient.get<ApiResponse<OrderLookups>>(
    "/lookups/order-form"
  );
  return response.data.data;
};
 
export const useOrders = (): UseQueryResult<Array<Order>> =>
  useQuery({ queryKey: ["orders"], queryFn: getOrders });
 
export const useOrder = (id: number): UseQueryResult<Order> =>
  useQuery({ queryKey: ["orders", id], queryFn: () => getOrderById(id) });
 
export const useOrderLookups = (): UseQueryResult<OrderLookups> =>
  useQuery({ queryKey: ["lookups", "order-form"], queryFn: getOrderLookups });
 
export const useCreateOrder = (): UseMutationResult<
  Order,
  Error,
  OrderFormData
> => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
 
  return useMutation({
    mutationFn: createOrder,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["orders"] });
      await navigate({ to: "/orders" });
    },
  });
};
 
export const useUpdateOrder = (): UseMutationResult<
  Order,
  Error,
  { id: number; data: OrderFormData }
> => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
 
  return useMutation({
    mutationFn: updateOrder,
    onSuccess: async () => {
      // the single order is reloaded together with its items, so it is simply marked as outdated
      await queryClient.invalidateQueries({ queryKey: ["orders"] });
      await navigate({ to: "/orders" });
    },
  });
};
 
export const useDeleteOrder = (): UseMutationResult<void, Error, number> => {
  const queryClient = useQueryClient();
 
  return useMutation({
    mutationFn: deleteOrder,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
};

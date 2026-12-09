import type { Client } from "@/features/clients/types";
 
// The structures of the backend DTOs: CargoOrderResponseDTO and the DTOs nested in it
export type OrderStatus = { id: number; name: string };
 
export type Employee = { id: number; fullName: string; phone: string };
 
export type OrderItem = {
  id: number;
  cargoName: string;
  cargoType: string;
  voyageId: number;
  departureDate: string;
  arrivalDate: string;
  weight: number;
  volume: number;
  cost: number;
};
 
export type Order = {
  id: number;
  orderDate: string;
  client: Client;
  status: OrderStatus;
  employee: Employee;
  // only the single-order request returns the items
  items?: Array<OrderItem>;
  totalCost?: number;
};
 
export type OrderLookups = {
  statuses: Array<OrderStatus>;
  employees: Array<Employee>;
};

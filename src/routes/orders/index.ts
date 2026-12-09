import { createFileRoute } from "@tanstack/react-router";
import { OrdersListPage } from "@/features/orders/pages/OrdersListPage";
import { requireAuth } from "@/lib/auth";
 
export const Route = createFileRoute("/orders/")({
  beforeLoad: requireAuth,
  component: OrdersListPage,
});

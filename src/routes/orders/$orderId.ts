import { createFileRoute } from "@tanstack/react-router";
import { OrderEditPage } from "@/features/orders/pages/OrderEditPage";
import { requireAuth } from "@/lib/auth";
 
export const Route = createFileRoute("/orders/$orderId")({
  beforeLoad: requireAuth,
  component: OrderEditPage,
});

import { createFileRoute } from "@tanstack/react-router";
import { OrderCreatePage } from "@/features/orders/pages/OrderCreatePage";
import { requireAuth } from "@/lib/auth";
 
export const Route = createFileRoute("/orders/new")({
  beforeLoad: requireAuth,
  component: OrderCreatePage,
});

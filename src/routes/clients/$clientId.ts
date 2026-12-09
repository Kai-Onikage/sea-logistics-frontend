import { createFileRoute } from "@tanstack/react-router";
import { ClientEditPage } from "@/features/clients/pages/ClientEditPage";
import { requireAuth } from "@/lib/auth";
 
export const Route = createFileRoute("/clients/$clientId")({
  beforeLoad: requireAuth,
  component: ClientEditPage,
});

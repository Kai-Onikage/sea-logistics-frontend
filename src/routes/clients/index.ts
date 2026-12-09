import { createFileRoute } from "@tanstack/react-router";
import { ClientsListPage } from "@/features/clients/pages/ClientsListPage";
import { requireAuth } from "@/lib/auth";
 
export const Route = createFileRoute("/clients/")({
  beforeLoad: requireAuth,
  component: ClientsListPage,
});

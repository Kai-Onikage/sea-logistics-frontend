import { createFileRoute } from "@tanstack/react-router";
import { ClientCreatePage } from "@/features/clients/pages/ClientCreatePage";
import { requireAuth } from "@/lib/auth";
 
export const Route = createFileRoute("/clients/new")({
  beforeLoad: requireAuth,
  component: ClientCreatePage,
});

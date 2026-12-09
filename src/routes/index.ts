import { createFileRoute, redirect } from "@tanstack/react-router";
 
// the start page of the boilerplate is replaced by a redirect to the list of orders
export const Route = createFileRoute("/")({
  beforeLoad: () => {
    // eslint-disable-next-line @typescript-eslint/only-throw-error -- this is how TanStack Router redirects
    throw redirect({ to: "/orders" });
  },
});

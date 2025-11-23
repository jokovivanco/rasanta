import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/supports")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/_authenticated/supports"!</div>;
}

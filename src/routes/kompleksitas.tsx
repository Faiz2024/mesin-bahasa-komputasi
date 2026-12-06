import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/kompleksitas")({
  beforeLoad: () => { throw redirect({ to: "/", statusCode: 301 }); },
});

import { createFileRoute, redirect } from "@tanstack/react-router";

// Visitors who type /index land on the home page instead of a 404.
export const Route = createFileRoute("/index")({
  beforeLoad: () => {
    throw redirect({ to: "/", replace: true });
  },
});

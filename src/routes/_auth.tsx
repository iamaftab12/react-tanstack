import { createFileRoute, redirect } from "@tanstack/react-router";

import { getUser } from "../lib/auth";

// Pathless layout: adds no URL segment, guards every route inside _auth/.
export const Route = createFileRoute("/_auth")({
  beforeLoad: ({ location }) => {
    if (!getUser()) {
      throw redirect({ to: "/login", search: { redirect: location.href } });
    }
  },
});

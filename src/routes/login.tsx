import { createFileRoute } from "@tanstack/react-router";

import Login from "../app/pages/Login";

export const Route = createFileRoute("/login")({
  // Only accept paths inside this app, so a link cannot send people elsewhere.
  validateSearch: (search: Record<string, unknown>): { redirect?: string } => {
    const target = search.redirect;
    return typeof target === "string" && /^\/(?![/\\])/.test(target)
      ? { redirect: target }
      : {};
  },
  component: Login,
});

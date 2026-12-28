import { createFileRoute, redirect } from "@tanstack/react-router";

import { AdminLayout } from "../../app/pages/Admin";
import { getUser } from "../../lib/auth";

export const Route = createFileRoute("/_auth/admin")({
  // _auth has already checked for a login, so only the role is checked here.
  beforeLoad: () => {
    if (getUser()?.role !== "admin") throw redirect({ to: "/forbidden" });
  },
  component: AdminLayout,
});

import { createFileRoute } from "@tanstack/react-router";

import { AdminOverview } from "../../../app/pages/Admin";

export const Route = createFileRoute("/_auth/admin/")({
  component: AdminOverview,
});

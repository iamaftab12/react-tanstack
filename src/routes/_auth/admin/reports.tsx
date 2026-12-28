import { createFileRoute } from "@tanstack/react-router";

import { AdminReports } from "../../../app/pages/Admin";

export const Route = createFileRoute("/_auth/admin/reports")({
  component: AdminReports,
});

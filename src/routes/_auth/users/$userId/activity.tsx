import { createFileRoute } from "@tanstack/react-router";

import { UserActivity } from "../../../../app/pages/Users";

export const Route = createFileRoute("/_auth/users/$userId/activity")({
  component: UserActivity,
});

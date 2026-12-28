import { createFileRoute } from "@tanstack/react-router";

import { UserProfile } from "../../../../app/pages/Users";

export const Route = createFileRoute("/_auth/users/$userId/")({
  component: UserProfile,
});

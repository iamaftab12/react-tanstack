import { createFileRoute } from "@tanstack/react-router";

import { UsersLayout } from "../../app/pages/Users";

export const Route = createFileRoute("/_auth/users")({
  component: UsersLayout,
});

import { createFileRoute } from "@tanstack/react-router";

import { UsersIndex } from "../../../app/pages/Users";

export const Route = createFileRoute("/_auth/users/")({
  component: UsersIndex,
});

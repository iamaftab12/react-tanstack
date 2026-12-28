import { createFileRoute, notFound } from "@tanstack/react-router";

import { users } from "../../../app/data/users";
import { UserLayout, UserNotFound } from "../../../app/pages/Users";

export const Route = createFileRoute("/_auth/users/$userId")({
  loader: ({ params }) => {
    const user = users.find((item) => item.id === params.userId);
    if (!user) throw notFound();
    return user;
  },
  component: UserLayout,
  notFoundComponent: UserNotFound,
});

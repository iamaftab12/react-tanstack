import { getRouteApi, Link, Outlet } from "@tanstack/react-router";

import { users } from "../data/users";

const userRoute = getRouteApi("/_auth/users/$userId");

export function UsersLayout() {
  return (
    <div className="mx-auto flex max-w-3xl gap-8">
      <aside className="flex w-48 flex-col gap-1 border-r pr-4">
        <h3>Users</h3>
        {users.map((user) => (
          <Link
            key={user.id}
            to="/users/$userId"
            params={{ userId: user.id }}
            className="section-link"
          >
            {user.name}
          </Link>
        ))}
      </aside>
      <section className="flex-1">
        <Outlet />
      </section>
    </div>
  );
}

export function UsersIndex() {
  return <p>Select a user from the list to see their details.</p>;
}

export function UserLayout() {
  const user = userRoute.useLoaderData();
  const { userId } = userRoute.useParams();

  return (
    <>
      <h2>{user.name}</h2>
      <nav className="mb-4 flex gap-2">
        <Link
          to="/users/$userId"
          params={{ userId }}
          activeOptions={{ exact: true }}
          className="section-link"
        >
          Profile
        </Link>
        <Link to="/users/$userId/activity" params={{ userId }} className="section-link">
          Activity
        </Link>
      </nav>
      <Outlet />
    </>
  );
}

export function UserProfile() {
  const user = userRoute.useLoaderData();
  return (
    <>
      <p>Team: {user.team}</p>
      <p>Email: {user.email}</p>
    </>
  );
}

export function UserActivity() {
  const user = userRoute.useLoaderData();
  return (
    <ul className="list-disc pl-5">
      {user.activity.map((entry) => (
        <li key={entry}>{entry}</li>
      ))}
    </ul>
  );
}

export function UserNotFound() {
  const { userId } = userRoute.useParams();
  return <p>No user found with id "{userId}".</p>;
}

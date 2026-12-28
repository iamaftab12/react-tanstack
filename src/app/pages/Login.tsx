import { getRouteApi, useRouter } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { login, useUser, type Role } from "@/lib/auth";

const route = getRouteApi("/login");

export default function Login() {
  const router = useRouter();
  const { redirect } = route.useSearch();
  const user = useUser();

  function signIn(role: Role) {
    login(role);
    router.history.push(redirect ?? "/");
  }

  return (
    <div className="app-login-wrapper text-center">
      <h2>Login</h2>
      <p>{user ? `Signed in as ${user.name}.` : "Pick a demo role to sign in."}</p>
      <div className="mt-4 flex justify-center gap-2">
        <Button onClick={() => signIn("admin")}>Sign in as Admin</Button>
        <Button variant="outline" onClick={() => signIn("user")}>
          Sign in as User
        </Button>
      </div>
    </div>
  );
}

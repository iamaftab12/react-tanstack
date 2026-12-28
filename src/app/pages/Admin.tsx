import { Link, Outlet } from "@tanstack/react-router";

export function AdminLayout() {
  return (
    <div className="mx-auto max-w-3xl">
      <h2>Admin area</h2>
      <nav className="mb-4 flex gap-2">
        <Link to="/admin" activeOptions={{ exact: true }} className="section-link">
          Overview
        </Link>
        <Link to="/admin/reports" className="section-link">
          Reports
        </Link>
      </nav>
      <Outlet />
    </div>
  );
}

export function AdminOverview() {
  return <p>3 users, 2 roles, 0 pending approvals.</p>;
}

export function AdminReports() {
  return (
    <ul className="list-disc pl-5">
      <li>Weekly sign-ins: 42</li>
      <li>Open support tickets: 7</li>
      <li>Storage used: 63%</li>
    </ul>
  );
}

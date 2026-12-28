import { Link } from "@tanstack/react-router";

export default function Forbidden() {
  return (
    <div className="text-center">
      <h2>Access denied</h2>
      <p>Your role cannot open this page.</p>
      <Link to="/login" className="section-link">
        Sign in with another role
      </Link>
    </div>
  );
}

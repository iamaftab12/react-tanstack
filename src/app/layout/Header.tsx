import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { MenuIcon, XIcon } from "lucide-react";

import { logout, useUser } from "../../lib/auth";

export default function Header() {
  const navigate = useNavigate();
  const user = useUser();
  // Only matters on small screens; wider screens always show the links.
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  function handleLogout() {
    closeMenu();
    logout();
    return navigate({ to: "/login" });
  }

  return (
    <header className="app-header">
      <button
        type="button"
        className="app-header-toggle"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="app-header-nav"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <XIcon /> : <MenuIcon />}
      </button>
      <nav
        id="app-header-nav"
        className={menuOpen ? "app-header-nav open" : "app-header-nav"}
      >
        <Link to="/" onClick={closeMenu}>Home</Link>
        <Link to="/about" onClick={closeMenu}>About</Link>
        <Link to="/dashboard" onClick={closeMenu}>Dashboard</Link>
        {user && <Link to="/users" onClick={closeMenu}>Users</Link>}
        {user?.role === "admin" && (
          <Link to="/admin" onClick={closeMenu}>Admin</Link>
        )}
        {user ? (
          <button onClick={handleLogout}>Logout ({user.role})</button>
        ) : (
          <Link to="/login" onClick={closeMenu}>Login</Link>
        )}
      </nav>
    </header>
  );
}

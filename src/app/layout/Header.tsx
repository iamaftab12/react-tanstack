import { Link } from "@tanstack/react-router";
import { useNavigate } from "@tanstack/react-router";

export default function Header() {
  const navigate = useNavigate();
  function handleLogut(){
    return navigate({to:"/login"});
  }
  return (
    <header className="app-header">
      <nav className="app-header-nav">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/dashboard">Dashboard</Link>
        <button onClick={handleLogut}>Logout</button>
      </nav>
    </header>
  );
}

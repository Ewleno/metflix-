import { Link, useLocation } from "react-router-dom";

export default function Header({ search, setSearch, toggleTheme, darkMode }) {
  const location = useLocation();

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>MovieApp</h1>
        </div>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/about">About</Link>
        </nav>

        <div className="header-right">
          {location.pathname === "/" && (
            <input
              type="text"
              placeholder="Search movies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="header-search"
            />
          )}
          <button onClick={toggleTheme} className="theme-btn">
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </div>
    </header>
  );
}

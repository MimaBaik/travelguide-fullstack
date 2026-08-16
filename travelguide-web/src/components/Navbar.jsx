import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FaMapMarkedAlt, FaBars, FaTimes, FaUserCircle } from "react-icons/fa";
import SearchBar from "./SearchBar";
import "./Navbar.css";

const MENU = [
  { label: "Beranda", to: "/" },
  { label: "Destinasi", to: "/#destinasi" },
  { label: "Kuliner", to: "/kuliner" },
  { label: "Budaya", to: "/#budaya" },
  { label: "Video", to: "/video" },
];

const getStoredUser = () => {
  try {
    const raw = localStorage.getItem("tg_user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(getStoredUser);
  const navigate = useNavigate();
  const location = useLocation();

  // Re-check login state whenever the route changes (e.g. right after
  // login/register redirects to another page) since localStorage writes
  // don't trigger a re-render on their own.
  useEffect(() => {
    setUser(getStoredUser());
  }, [location.pathname]);

  const handleSearch = (query) => {
    if (query?.trim()) {
      navigate(`/?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("tg_token");
    localStorage.removeItem("tg_user");
    setUser(null);
    setOpen(false);
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo">
          <span className="navbar-logo-icon">
            <FaMapMarkedAlt />
          </span>
          TravelGuide
        </Link>

        <nav className={`navbar-menu ${open ? "is-open" : ""}`}>
          {MENU.map((item) => (
            <Link key={item.label} to={item.to} className="navbar-menu-link" onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <div className="navbar-menu-actions">
            {user ? (
              <>
                <span className="navbar-user">
                  <FaUserCircle /> {user.fullName}
                </span>
                <button type="button" className="btn btn-ghost" onClick={handleLogout}>
                  Keluar
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost">Masuk</Link>
                <Link to="/register" className="btn btn-primary">Daftar</Link>
              </>
            )}
          </div>
        </nav>

        <div className="navbar-search">
          <SearchBar variant="default" onSearch={handleSearch} />
        </div>

        <div className="navbar-actions">
          {user ? (
            <>
              <span className="navbar-user">
                <FaUserCircle /> {user.fullName}
              </span>
              <button type="button" className="btn btn-ghost" onClick={handleLogout}>
                Keluar
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost">Masuk</Link>
              <Link to="/register" className="btn btn-primary">Daftar</Link>
            </>
          )}
        </div>

        <button className="navbar-toggle" onClick={() => setOpen((v) => !v)} aria-label="Menu">
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;

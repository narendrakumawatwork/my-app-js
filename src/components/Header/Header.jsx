import React from "react";
import { Link, NavLink } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const menuItems = [
    { title: "Home", path: "/" },
    { title: "Shop", path: "/shop" },
    { title: "Gallery", path: "/gallery" },
    { title: "Post", path: "/post" },
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo" onClick={closeMenu}>
          Lumina Gallery
        </Link>

        <button
          className={`menu-toggle ${isMenuOpen ? "open" : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        <nav className={`nav ${isMenuOpen ? "nav-open" : ""}`}>
          <ul className="nav-list">
            {menuItems.map((item) => (
              <li key={item.title} className="nav-item">
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    isActive ? "nav-link active" : "nav-link"
                  }
                  onClick={closeMenu}
                >
                  {item.title}
                </NavLink>
              </li>
            ))}
            {/* Dynamic Auth Link */}
            {localStorage.getItem("currentUser") ? (
              <li className="nav-item">
                <button
                  onClick={() => {
                    localStorage.removeItem("currentUser");
                    // Force refresh and redirect to login
                    window.location.href = "/login";
                    closeMenu();
                  }}
                  className="nav-link"
                  style={{
                    cursor: "pointer",
                    background: "none",
                    border: "none",
                    fontSize: "inherit",
                    fontFamily: "inherit",
                    padding: "0.5rem 1rem",
                  }}
                >
                  Logout
                </button>
              </li>
            ) : (
              <li className="nav-item">
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    isActive ? "nav-link active" : "nav-link"
                  }
                  onClick={closeMenu}
                >
                  Login
                </NavLink>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;

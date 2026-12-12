
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import "../App.css";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About College", path: "/about" },
  { name: "Departments", path: "/departments" },
  { name: "Syllabus & Practicals", path: "/syllabus-practicals" },
  { name: "Study Materials", path: "/study-materials" },
  { name: "Previous Papers", path: "/previous-papers" },
  { name: "Gallery", path: "/gallery" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-container">

        {/* College Logo and Name */}
        <Link
          to="/"
          className="brand"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src="/college-logo-transparent.png"
            alt="Mahila BCA Mahavidyalaya Logo"
            className="brand-logo"
            onError={(e) => {
              console.error("Logo not found:", e.currentTarget.src);
            }}
          />

          <div className="brand-info">
            <span className="brand-trust">
              JEEVAN REKHA PRATISHTHAN'S
            </span>

            <h2>Mahila B.C.A. Mahavidyalaya</h2>

            <span className="brand-location">
              Latur, Maharashtra
            </span>
          </div>
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {/* Navigation Links */}
        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}

          <Link
            to="/admin"
            className="admin-link"
            onClick={() => setMenuOpen(false)}
          >
            Admin
          </Link>
        </nav>

      </div>
    </header>
  );
}

export default Navbar;

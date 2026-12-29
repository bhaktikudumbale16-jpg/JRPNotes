
import { useState, useEffect } from "react";
import {
  NavLink,
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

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
  const navigate = useNavigate();
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);

  const [isStudentLoggedIn, setIsStudentLoggedIn] = useState(
    () =>
      Boolean(localStorage.getItem("token")) &&
      localStorage.getItem("role") === "student"
  );

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Update login status after navigation
  useEffect(() => {
    const checkLoginStatus = () => {
      const token = localStorage.getItem("token");
      const role = localStorage.getItem("role");

      setIsStudentLoggedIn(
        Boolean(token) && role === "student"
      );
    };

    checkLoginStatus();

    window.addEventListener("storage", checkLoginStatus);

    return () => {
      window.removeEventListener("storage", checkLoginStatus);
    };
  }, [location]);

  // Student Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");

    setIsStudentLoggedIn(false);
    closeMenu();

    navigate("/", { replace: true });
  };

  return (
    <header className="navbar">
      <div className="nav-container">

        {/* College Logo and Name */}
        <Link
          to="/"
          className="brand"
          onClick={closeMenu}
        >
          <img
            src="/college-logo-transparent.png"
            alt="Mahila B.C.A. Mahavidyalaya Logo"
            className="brand-logo"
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

        {/* Mobile Menu */}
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
              onClick={closeMenu}
            >
              {link.name}
            </NavLink>
          ))}

          {/* Student Login / Logout */}
          {isStudentLoggedIn ? (
            <button
              type="button"
              className="student-nav-link"
              onClick={handleLogout}
            >
              Student Logout
            </button>
          ) : (
            <Link
              to="/student/login"
              className="student-nav-link"
              onClick={closeMenu}
            >
              Student Login
            </Link>
          )}

          {/* Admin */}
          <Link
            to="/admin"
            className="admin-link"
            onClick={closeMenu}
          >
            Admin
          </Link>

        </nav>
      </div>
    </header>
  );
}

export default Navbar;

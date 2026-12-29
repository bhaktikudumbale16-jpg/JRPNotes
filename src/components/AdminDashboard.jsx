
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  BookOpen,
  FileText,
  Bell,
  LogOut,
  LayoutDashboard,
  Users,
} from "lucide-react";

import { getNotes } from "../services/noteService";
import { getNotices } from "../services/noticeService";
import { logoutAdmin } from "../services/authService";

function AdminDashboard() {
  const navigate = useNavigate();

  const [notes, setNotes] = useState([]);
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    getNotes()
      .then((data) =>
        setNotes(Array.isArray(data) ? data : data.notes || [])
      )
      .catch(() => setNotes([]));

    getNotices()
      .then((data) =>
        setNotices(Array.isArray(data) ? data : data.notices || [])
      )
      .catch(() => setNotices([]));
  }, []);

  const handleLogout = () => {
    logoutAdmin();
    navigate("/admin");
  };

  return (
    <div className="admin-dashboard">

      {/* Sidebar */}
      <aside className="admin-sidebar">
        <h2>College Admin</h2>
        <p>Learning Portal</p>

        <Link to="/admin">
          <LayoutDashboard size={18} />
          Dashboard
        </Link>

        <Link to="/admin">
          <FileText size={18} />
          Manage Notes
        </Link>

        <Link to="/admin">
          <Bell size={18} />
          Manage Notices
        </Link>

        {/* Faculty Dashboard Navigation */}
        <Link to="/faculty/dashboard">
          <Users size={18} />
          Faculty Dashboard
        </Link>

        <button onClick={handleLogout}>
          <LogOut size={18} />
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="admin-main">

        <div className="admin-topbar">
          <div>
            <p className="eyebrow">ADMINISTRATION</p>
            <h1>Dashboard</h1>
          </div>
        </div>

        {/* Statistics */}
        <div className="admin-stats">

          <article className="admin-stat">
            <BookOpen />
            <h3>{notes.length}</h3>
            <p>Total Resources</p>
          </article>

          <article className="admin-stat">
            <Bell />
            <h3>{notices.length}</h3>
            <p>Total Notices</p>
          </article>

        </div>

        {/* Welcome Section */}
        <section className="admin-welcome">
          <h2>Welcome to your dashboard</h2>
          <p>
            Manage learning resources and announcements here.
          </p>
        </section>

      </main>
    </div>
  );
}

export default AdminDashboard;

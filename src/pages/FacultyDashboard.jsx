
// import { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { getMySubjects } from "../services/facultyService";
// import {
//   LayoutDashboard,
//   BookOpen,
//   FileText,
//   Clock,
//   LogOut,
//   Upload,
// } from "lucide-react";

// function FacultyDashboard() {
//   const navigate = useNavigate();

//   const [faculty, setFaculty] = useState(null);
//   const [subjects, setSubjects] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     // We will connect the backend API here next.
//     setLoading(false);
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     navigate("/faculty/login");
//   };

//   return (
//     <div className="faculty-dashboard">

//       <aside className="faculty-sidebar">
//         <h2>Faculty Portal</h2>
//         <p>Learning Portal</p>

//         <Link to="/faculty/dashboard">
//           <LayoutDashboard size={18} /> Dashboard
//         </Link>

//         <Link to="/faculty/notes">
//           <FileText size={18} /> My Notes
//         </Link>

//         <Link to="/faculty/upload">
//           <Upload size={18} /> Upload Notes
//         </Link>

//         <button onClick={handleLogout}>
//           <LogOut size={18} /> Logout
//         </button>
//       </aside>

//       <main className="faculty-main">

//         <header className="faculty-topbar">
//           <div>
//             <p className="eyebrow">FACULTY PORTAL</p>
//             <h1>Dashboard</h1>
//             <p>Manage your subjects and learning resources.</p>
//           </div>
//         </header>

//         <section className="faculty-welcome">
//           <h2>
//             Welcome{faculty?.name ? `, ${faculty.name}` : " Faculty"}!
//           </h2>
//           <p>
//             Manage your assigned subjects and share study materials
//             with students.
//           </p>
//         </section>

//         <section className="faculty-stats">

//           <article className="faculty-stat">
//             <BookOpen />
//             <h3>{subjects.length}</h3>
//             <p>Assigned Subjects</p>
//           </article>

//           <article className="faculty-stat">
//             <FileText />
//             <h3>0</h3>
//             <p>Total Notes</p>
//           </article>

//           <article className="faculty-stat">
//             <Clock />
//             <h3>0</h3>
//             <p>Pending Approval</p>
//           </article>

//         </section>

//         <section className="faculty-subjects">
//           <h2>My Assigned Subjects</h2>

//           {loading ? (
//             <p>Loading subjects...</p>
//           ) : subjects.length === 0 ? (
//             <p>No subjects assigned yet.</p>
//           ) : (
//             <div className="subject-grid">
//               {subjects.map((subject) => (
//                 <article key={subject._id} className="subject-card">
//                   <BookOpen />
//                   <h3>{subject.name}</h3>
//                   <p>Semester {subject.semester}</p>
//                   <p>{subject.code}</p>
//                 </article>
//               ))}
//             </div>
//           )}
//         </section>

//       </main>
//     </div>
//   );
// }

// export default FacultyDashboard;

import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { getMySubjects } from "../services/facultyService";

import {
  LayoutDashboard,
  BookOpen,
  FileText,
  Clock,
  LogOut,
  Upload,
} from "lucide-react";

function FacultyDashboard() {
  const navigate = useNavigate();

  const [faculty, setFaculty] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Faculty Details and Assigned Subjects
  useEffect(() => {
    const fetchMySubjects = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getMySubjects();

        setFaculty(data.faculty);

        setSubjects(
          data.faculty?.assignedSubjectIds || []
        );

      } catch (error) {
        console.error(
          "Faculty Dashboard Error:",
          error.response?.data || error.message
        );

        setError(
          error.response?.data?.message ||
          "Unable to load assigned subjects."
        );

      } finally {
        setLoading(false);
      }
    };

    fetchMySubjects();
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/faculty/login");
  };

  return (
    <div className="faculty-dashboard">

      {/* Sidebar */}
      <aside className="faculty-sidebar">

        <h2>Faculty Portal</h2>
        <p>Learning Portal</p>

        <Link to="/faculty/dashboard">
          <LayoutDashboard size={18} />
          Dashboard
        </Link>

        <Link to="/faculty/notes">
          <FileText size={18} />
          My Notes
        </Link>

        <Link to="/faculty/upload">
          <Upload size={18} />
          Upload Notes
        </Link>

        <button onClick={handleLogout}>
          <LogOut size={18} />
          Logout
        </button>

      </aside>

      {/* Main Content */}
      <main className="faculty-main">

        {/* Header */}
        <header className="faculty-topbar">
          <div>
            <p className="eyebrow">FACULTY PORTAL</p>

            <h1>Dashboard</h1>

            <p>
              Manage your subjects and learning resources.
            </p>
          </div>
        </header>

        {/* Welcome Section */}
        <section className="faculty-welcome">

          <h2>
            Welcome
            {faculty?.name ? `, ${faculty.name}` : " Faculty"}!
          </h2>

          <p>
            Manage your assigned subjects and share study
            materials with students.
          </p>

        </section>

        {/* Statistics */}
        <section className="faculty-stats">

          <article className="faculty-stat">
            <BookOpen />

            <h3>{subjects.length}</h3>

            <p>Assigned Subjects</p>
          </article>

          <article className="faculty-stat">
            <FileText />

            <h3>0</h3>

            <p>Total Notes</p>
          </article>

          <article className="faculty-stat">
            <Clock />

            <h3>0</h3>

            <p>Pending Approval</p>
          </article>

        </section>

        {/* Assigned Subjects */}
        <section className="faculty-subjects">

          <h2>My Assigned Subjects</h2>

          {loading ? (
            <p>Loading assigned subjects...</p>
          ) : error ? (
            <p>{error}</p>
          ) : subjects.length === 0 ? (
            <p>No subjects assigned yet.</p>
          ) : (

            <div className="subject-grid">

              {subjects.map((subject) => (

                <article
                  key={subject._id}
                  className="subject-card"
                >
                  <BookOpen />

                  <h3>{subject.name}</h3>

                  <p>
                    Semester {subject.semester}
                  </p>

                  <p>
                    Subject Code: {subject.code}
                  </p>

                </article>

              ))}

            </div>

          )}

        </section>

      </main>

    </div>
  );
}

export default FacultyDashboard;

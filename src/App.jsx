// import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";

// import MainLayout from "./layouts/MainLayout";
// import AdminLayout from "./layouts/AdminLayout";

// import Home from "./pages/Home";
// import AboutCollege from "./pages/AboutCollege";
// import Departments from "./pages/Departments";
// import SyllabusPracticals from "./pages/SyllabusPracticals";
// import StudyMaterials from "./pages/StudyMaterials";
// import PreviousPapers from "./pages/PreviousPapers";
// import Gallery from "./pages/Gallery";
// import NotFound from "./pages/NotFound";

// import FacultyLogin from "./pages/FacultyLogin";
// import FacultyDashboard from "./pages/FacultyDashboard";

// import StudentLogin from "./pages/StudentLogin";

// import AdminDashboard from "./components/AdminDashboard";
// import TYBCASemesterV from "./components/TYBCASemesterV";
// import StudentRegister from "./pages/StudentRegister";

// import "./App.css";

// // Student Route Protection
// function StudentProtectedRoute({ children }) {
//   const location = useLocation();

//   const token = localStorage.getItem("token");
//   const role = localStorage.getItem("role");

//   if (!token || role !== "student") {
//     return (
//       <Navigate
//         to="/student/login"
//         replace
//         state={{
//           from: location.pathname + location.search,
//         }}
//       />
//     );
//   }

//   return children;
// }

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         {/* Main Website */}
//         <Route element={<MainLayout />}>
//           <Route path="/" element={<Home />} />

//           <Route path="/about" element={<AboutCollege />} />

//           <Route path="/departments" element={<Departments />} />

//           <Route path="/syllabus-practicals" element={<SyllabusPracticals />} />

//           {/* Student Login Required */}
//           <Route
//             path="/study-materials"
//             element={
//               <StudentProtectedRoute>
//                 <StudyMaterials />
//               </StudentProtectedRoute>
//             }
//           />

//           <Route path="/ty-bca-semester-v" element={<TYBCASemesterV />} />

//           <Route path="/previous-papers" element={<PreviousPapers />} />

//           <Route path="/gallery" element={<Gallery />} />
//         </Route>

//         {/* Faculty Login */}
//         <Route path="/faculty/login" element={<FacultyLogin />} />

//         {/* Faculty Dashboard */}
//         <Route path="/faculty/dashboard" element={<FacultyDashboard />} />

//         {/* Student Login */}
//         <Route path="/student/login" element={<StudentLogin />} />

//         {/* Old Student Dashboard URL redirects to Study Materials */}
//         <Route
//           path="/student/dashboard"
//           element={
//             <StudentProtectedRoute>
//               <Navigate to="/study-materials" replace />
//             </StudentProtectedRoute>
//           }
//         />

//         {/* Admin Panel */}
//         <Route
//           path="/admin"
//           element={
//             <AdminLayout>
//               <AdminDashboard />
//             </AdminLayout>
//           }
//         />

//         <Route
//           path="/study-materials"
//           element={
//             <StudentProtectedRoute>
//               <StudyMaterials />
//             </StudentProtectedRoute>
//           }
//         />

//         {/* Not Found */}
//         <Route path="*" element={<NotFound />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;

import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import AdminLayout from "./layouts/AdminLayout";

import Home from "./pages/Home";
import AboutCollege from "./pages/AboutCollege";
import Departments from "./pages/Departments";
import SyllabusPracticals from "./pages/SyllabusPracticals";
import StudyMaterials from "./pages/StudyMaterials";
import PreviousPapers from "./pages/PreviousPapers";
import Gallery from "./pages/Gallery";
import NotFound from "./pages/NotFound";

import FacultyLogin from "./pages/FacultyLogin";
import FacultyDashboard from "./pages/FacultyDashboard";

import StudentLogin from "./pages/StudentLogin";
import StudentRegister from "./pages/StudentRegister";

import AdminDashboard from "./components/AdminDashboard";
import TYBCASemesterV from "./components/TYBCASemesterV";

import "./App.css";

// Student Route Protection
function StudentProtectedRoute({ children }) {
  const location = useLocation();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token || role !== "student") {
    return (
      <Navigate
        to="/student/login"
        replace
        state={{
          from: location.pathname + location.search,
        }}
      />
    );
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main Website */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<AboutCollege />} />

          <Route path="/departments" element={<Departments />} />

          <Route path="/syllabus-practicals" element={<SyllabusPracticals />} />

          {/* Protected Student Study Materials */}
          <Route
            path="/study-materials"
            element={
              <StudentProtectedRoute>
                <StudyMaterials />
              </StudentProtectedRoute>
            }
          />

          <Route path="/ty-bca-semester-v" element={<TYBCASemesterV />} />

          <Route path="/previous-papers" element={<PreviousPapers />} />

          <Route path="/gallery" element={<Gallery />} />
        </Route>

        {/* Faculty Login */}
        <Route path="/faculty/login" element={<FacultyLogin />} />

        {/* Faculty Dashboard */}
        <Route path="/faculty/dashboard" element={<FacultyDashboard />} />

        {/* Student Login */}
        <Route path="/student/login" element={<StudentLogin />} />

        {/* Student Registration */}
        <Route path="/student/register" element={<StudentRegister />} />

        {/* Old Student Dashboard URL */}
        <Route
          path="/student/dashboard"
          element={
            <StudentProtectedRoute>
              <Navigate to="/study-materials" replace />
            </StudentProtectedRoute>
          }
        />

        {/* Admin Panel */}
        <Route
          path="/admin"
          element={
            <AdminLayout>
              <AdminDashboard />
            </AdminLayout>
          }
        />

        {/* Not Found */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

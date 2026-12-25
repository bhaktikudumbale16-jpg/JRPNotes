
import { BrowserRouter, Routes, Route } from "react-router-dom";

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

import AdminDashboard from "./components/AdminDashboard";
import TYBCASemesterV from "./components/TYBCASemesterV";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main Website */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutCollege />} />
          <Route path="/departments" element={<Departments />} />
          <Route
            path="/syllabus-practicals"
            element={<SyllabusPracticals />}
          />
          <Route
            path="/study-materials"
            element={<StudyMaterials />}
          />
          <Route
            path="/ty-bca-semester-v"
            element={<TYBCASemesterV />}
          />
          <Route
            path="/previous-papers"
            element={<PreviousPapers />}
          />
          <Route path="/gallery" element={<Gallery />} />
        </Route>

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

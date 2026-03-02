import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Slider from "./components/Slider";
import ContactUs from "./components/ContactUs";
import TeamMember from "./components/TeamMember";
import Login from "./components/Login";

import AdminDashboard from "./components/AdminDashboard";
import UserDashboard from "./components/UserDashboard";
function App() {
  const location = useLocation(); // detect current route

  // Hide Navbar & Footer only on login page
  const hideCommonLayout =
    location.pathname === "/login" ||
    location.pathname === "/admin-dashboard" ||
    location.pathname === "/user-dashboard";

  return (
    <>
      {/* Navbar hidden on login + dashboards */}
      {!hideCommonLayout && <Navbar />}

      <Routes>
        {/* Homepage */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Slider />
              <Home />
              <ContactUs />
              <TeamMember />
            </>
          }
        />

        {/* Login Page */}
        <Route path="/login" element={<Login />} />

        {/* Admin Dashboard */}
        <Route path="/admin-dashboard" element={<AdminDashboard />} />

        {/* User Dashboard */}
        <Route path="/user-dashboard" element={<UserDashboard />} />
      </Routes>

      {/* Footer hidden on login + dashboards */}
      {!hideCommonLayout && <Footer />}
    </>
  );
}

export default App;

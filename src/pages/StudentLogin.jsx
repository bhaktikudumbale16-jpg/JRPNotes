
import React, { useState } from "react";
import {
  useNavigate,
  Link,
  useLocation,
} from "react-router-dom";

import api from "../services/api";

function StudentLogin() {
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email.trim() || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await api.post("/auth/login", {
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });

      const data = response.data;

      if (!data.token) {
        throw new Error("Login token was not received.");
      }

      // Only students can access the Study Materials page.
      if (data.role !== "student") {
        setError(
          "Access denied. Please use your correct login portal."
        );
        return;
      }

      // Save student authentication details.
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("userId", data.userId || "");
      localStorage.setItem("userName", data.name || "");

      // Redirect to the original Study Materials URL.
      const returnPath = location.state?.from;

      const safeReturnPath =
        typeof returnPath === "string" &&
        (returnPath === "/study-materials" ||
          returnPath.startsWith("/study-materials?"))
          ? returnPath
          : "/study-materials";

      navigate(safeReturnPath, {
        replace: true,
      });

    } catch (err) {
      console.error("Student Login Error:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="student-login-page">

      <style>{`
        * {
          box-sizing: border-box;
        }

        .student-login-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 25px;
          background: linear-gradient(135deg, #eaf1f9, #f7f9fc);
          font-family: Arial, sans-serif;
        }

        .student-login-card {
          width: 100%;
          max-width: 430px;
          background: #ffffff;
          padding: 42px 38px;
          border-radius: 18px;
          box-shadow: 0 15px 45px rgba(20, 54, 88, 0.12);
        }

        .student-login-icon {
          width: 65px;
          height: 65px;
          border-radius: 16px;
          background: #e9f2fb;
          color: #174b7a;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 30px;
          margin-bottom: 22px;
        }

        .student-login-card h1 {
          color: #163d63;
          font-size: 27px;
          margin: 0 0 9px;
        }

        .student-login-subtitle {
          color: #718096;
          font-size: 14px;
          line-height: 1.6;
          margin-bottom: 30px;
        }

        .student-form-group {
          margin-bottom: 20px;
        }

        .student-form-group label {
          display: block;
          color: #34445a;
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 9px;
        }

        .student-form-group input {
          width: 100%;
          padding: 14px;
          border: 1px solid #dce3ec;
          border-radius: 9px;
          outline: none;
          font-size: 14px;
          transition: 0.2s;
        }

        .student-form-group input:focus {
          border-color: #24649b;
          box-shadow: 0 0 0 3px rgba(36, 100, 155, 0.1);
        }

        .student-password-wrapper {
          position: relative;
        }

        .student-password-wrapper input {
          padding-right: 65px;
        }

        .student-password-toggle {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          border: none;
          background: transparent;
          color: #24649b;
          cursor: pointer;
          font-size: 12px;
          font-weight: 600;
        }

        .student-login-error {
          background: #fff0ef;
          color: #b42318;
          padding: 12px;
          border-radius: 8px;
          font-size: 13px;
          margin-bottom: 18px;
        }

        .student-login-button {
          width: 100%;
          padding: 15px;
          background: #174b7a;
          color: white;
          border: none;
          border-radius: 9px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: 0.2s;
          margin-top: 5px;
        }

        .student-login-button:hover {
          background: #10375c;
        }

        .student-login-button:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .student-login-footer {
          text-align: center;
          margin-top: 25px;
          font-size: 13px;
          color: #718096;
        }

        .student-login-footer a {
          color: #174b7a;
          text-decoration: none;
          font-weight: 600;
        }

        .student-login-footer a:hover {
          text-decoration: underline;
        }

        @media (max-width: 480px) {
          .student-login-card {
            padding: 32px 23px;
          }
        }
      `}</style>

      <div className="student-login-card">

        <div className="student-login-icon">🎓</div>

        <h1>Student Login</h1>

        <p className="student-login-subtitle">
          Welcome back! Login to access your college
          notes and study materials.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="student-form-group">
            <label htmlFor="email">Email Address</label>

            <input
              id="email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              autoComplete="username"
              required
            />
          </div>

          <div className="student-form-group">
            <label htmlFor="password">Password</label>

            <div className="student-password-wrapper">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="student-password-toggle"
                onClick={() =>
                  setShowPassword((prev) => !prev)
                }
              >
                {showPassword ? "HIDE" : "SHOW"}
              </button>
            </div>
          </div>

          {error && (
            <div className="student-login-error" role="alert">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="student-login-button"
            disabled={loading}
          >
            {loading
              ? "Logging in..."
              : "Login to Student Portal"}
          </button>

        </form>

        <div className="student-login-footer">
          <Link to="/">
            ← Back to College Website
          </Link>
        </div>

      </div>
    </div>
  );
}

export default StudentLogin;

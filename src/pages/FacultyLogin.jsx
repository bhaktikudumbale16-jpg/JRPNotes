
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { LogIn, Mail, Lock, BookOpen } from "lucide-react";
import { loginAdmin } from "../services/authService";

function FacultyLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const data = await loginAdmin({ email, password });

      if (data.role !== "faculty") {
        localStorage.removeItem("token");
        setError("Access denied. Please use a Faculty account.");
        return;
      }

      localStorage.setItem("user", JSON.stringify(data));

      navigate("/faculty/dashboard");

    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid email or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="faculty-login-page">

      <div className="faculty-login-card">

        <div className="faculty-login-icon">
          <BookOpen size={32} />
        </div>

        <h1>Faculty Login</h1>

        <p>Sign in to access your Faculty Portal</p>

        <form onSubmit={handleSubmit}>

          <label>Email Address</label>

          <div className="faculty-input-group">
            <Mail size={18} />
            <input
              type="email"
              placeholder="Enter your faculty email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <label>Password</label>

          <div className="faculty-input-group">
            <Lock size={18} />
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <p className="faculty-login-error">{error}</p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Login to Faculty Portal"}
            <LogIn size={18} />
          </button>

        </form>

        <Link to="/">Back to Home</Link>

      </div>

    </div>
  );
}

export default FacultyLogin;

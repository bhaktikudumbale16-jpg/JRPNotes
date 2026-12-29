import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

// Academic structure of Mahila B.C.A. Mahavidyalaya
const academicPrograms = {
  "Computer Science & Applications": [
    {
      name: "Bachelor of Computer Applications",
      duration: 3,
    },
    {
      name: "M.Sc. Computer Science",
      duration: 2,
    },
  ],

  "Fashion Design": [
    {
      name: "Fashion Design",
      duration: 4,
    },
  ],

  "Clinical Laboratory Science": [
    {
      name: "B.Sc. Clinical Laboratory Science",
      duration: 3,
    },
  ],

  Microbiology: [
    {
      name: "B.Sc. Microbiology",
      duration: 3,
    },
    {
      name: "M.Sc. Microbiology",
      duration: 2,
    },
  ],
};

const inputClass =
  "h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 text-[14px] text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-blue-300 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100";

const labelClass = "mb-1.5 block text-[13px] font-semibold tracking-[0.1px] text-slate-700";

function StudentRegister() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    program: "",
    studyYear: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const availablePrograms = academicPrograms[formData.department] || [];

  const selectedProgram = availablePrograms.find((item) => item.name === formData.program);

  const availableYears = selectedProgram ? Array.from({ length: selectedProgram.duration }, (_, index) => `Year ${index + 1}`) : [];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      if (name === "department") {
        return {
          ...prev,
          department: value,
          program: "",
          studyYear: "",
        };
      }

      if (name === "program") {
        return {
          ...prev,
          program: value,
          studyYear: "",
        };
      }

      return {
        ...prev,
        [name]: value,
      };
    });

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.department || !formData.program || !formData.studyYear || !formData.password || !formData.confirmPassword) {
      setError("Please complete all fields.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await api.post("/auth/register", {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        department: formData.department,
        program: formData.program,
        studyYear: formData.studyYear,
        password: formData.password,
      });

      navigate("/student/login", {
        replace: true,
        state: {
          registered: true,
          email: formData.email.trim().toLowerCase(),
        },
      });
    } catch (err) {
      console.error("Student Registration Error:", err);

      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-y-auto bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 px-4 py-5 font-sans">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-32 -right-32 h-72 w-72 rounded-full bg-indigo-200/30 blur-3xl" />

      {/* Registration Card */}
      <div className="relative z-10 my-auto w-full max-w-2xl rounded-2xl border border-white/80 bg-white p-6 shadow-[0_20px_60px_rgba(30,64,175,0.10)] sm:p-8">
        {/* Header */}
        <div className="mb-5 flex items-center gap-4">
          <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-2xl shadow-sm">🎓</div>

          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-800">Student Portal</span>

            <h1 className="text-[26px] font-bold leading-tight tracking-tight text-slate-900">Create Account</h1>

            <p className="text-[13px] text-slate-500">Mahila B.C.A. Mahavidyalaya, Latur</p>
          </div>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2">
            {/* Full Name */}
            <div>
              <label htmlFor="name" className={labelClass}>
                Full Name
              </label>

              <input id="name" name="name" type="text" placeholder="Enter your full name" value={formData.name} onChange={handleChange} autoComplete="name" required className={inputClass} />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className={labelClass}>
                Email Address
              </label>

              <input id="email" name="email" type="email" placeholder="Enter your email" value={formData.email} onChange={handleChange} autoComplete="email" required className={inputClass} />
            </div>

            {/* Department */}
            <div>
              <label htmlFor="department" className={labelClass}>
                Academic Department
              </label>

              <select id="department" name="department" value={formData.department} onChange={handleChange} required className={`${inputClass} cursor-pointer`}>
                <option value="">Select department</option>

                {Object.keys(academicPrograms).map((department) => (
                  <option key={department} value={department}>
                    {department}
                  </option>
                ))}
              </select>
            </div>

            {/* Programme */}
            <div>
              <label htmlFor="program" className={labelClass}>
                Programme / Course
              </label>

              <select
                id="program"
                name="program"
                value={formData.program}
                onChange={handleChange}
                disabled={!formData.department}
                required
                className={`${inputClass} cursor-pointer disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400`}
              >
                <option value="">{formData.department ? "Select programme" : "Select department first"}</option>

                {availablePrograms.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Study Year */}
            <div className="sm:col-span-2">
              <label htmlFor="studyYear" className={labelClass}>
                Current Year of Study
              </label>

              <select
                id="studyYear"
                name="studyYear"
                value={formData.studyYear}
                onChange={handleChange}
                disabled={!formData.program}
                required
                className={`${inputClass} cursor-pointer disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400`}
              >
                <option value="">{formData.program ? "Select current year" : "Select programme first"}</option>

                {availableYears.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className={labelClass}>
                Create Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Minimum 8 characters"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  minLength={8}
                  required
                  className={`${inputClass} pr-16`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-bold text-blue-700 transition hover:text-blue-950"
                >
                  {showPassword ? "HIDE" : "SHOW"}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirmPassword" className={labelClass}>
                Confirm Password
              </label>

              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                placeholder="Enter password again"
                value={formData.confirmPassword}
                onChange={handleChange}
                autoComplete="new-password"
                required
                className={inputClass}
              />
            </div>
          </div>

          {/* Course Information */}
          {selectedProgram && (
            <div className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-[13px] leading-5 text-blue-800">
              <span className="font-bold">Course duration: </span>
              {selectedProgram.duration} years
              {" · "}
              {selectedProgram.duration * 2} semesters
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="rounded-lg border border-red-100 bg-red-50 px-3 py-2.5 text-[13px] text-red-700" role="alert">
              {error}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-blue-900 px-4 text-[15px] font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-950 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Create Student Account"}

            {!loading && <span>→</span>}
          </button>
        </form>

        {/* Footer */}
        {/* <div className="mt-5 border-t border-slate-100 pt-4 text-center">
          <p className="text-[13px] text-slate-600">
            Already have an account?{" "}
            <Link to="/student/login" className="font-bold text-blue-800 transition hover:text-blue-950 hover:underline">
              Login here
            </Link>
          </p>

          <Link to="/" className="mt-3 inline-block text-[13px] font-semibold text-slate-500 transition hover:text-blue-800">
            ← Back to College Website
          </Link>
        </div> */}

        {/* Animated Login Footer */}
        <div className="mt-5 border-t border-slate-100 pt-4">
          <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 px-4 py-3 transition-all duration-300 hover:border-blue-300 hover:shadow-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-50 motion-reduce:animate-none"></span>
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-700"></span>
            </span>

            <span className="text-[13px] font-medium text-slate-700">Already have an account?</span>

            <Link
              to="/student/login"
              className="group inline-flex items-center gap-1.5 rounded-lg bg-blue-900 px-3.5 py-2 text-[13px] font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-950 hover:shadow-lg active:scale-95 motion-reduce:transform-none"
            >
              Login here
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </div>

          <div className="mt-3 text-center">
            <Link to="/" className="inline-flex items-center gap-1 text-[12px] font-semibold text-slate-500 transition-colors duration-300 hover:text-blue-800">
              <span>←</span>
              Back to College Website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentRegister;

// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student"); // demo role selector
  const [name, setName] = useState("");
  const [regNo, setRegNo] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    // demo validation
    if (!identifier || !password) {
      alert("Enter email/student id and password ");
      return;
    }

    // DEMO: create demo token and user object
    const demoToken = "demo-token";
    const user = {
      name: name || "J G A I M Pathmasiri", // allow set name for demo
      regNo: regNo || identifier,
      role, // "student" | "lecturer" | "admin"
    };

    localStorage.setItem("token", demoToken);
    localStorage.setItem("user", JSON.stringify(user));

    // route to role-specific dashboard
    if (role === "student") navigate("/student/dashboard");
    else if (role === "lecturer") navigate("/lecturer/classroom");

    else navigate("/admin/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-[var(--card)] rounded-2xl p-8 shadow-2xl border border-[#123041]">
          <h2 className="text-2xl font-bold mb-1">Welcome Back</h2>
          <p className="text-[var(--muted)] mb-6">Login to your Student360 account </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-sm text-[var(--muted)]">Name </label>
              <input
                className="mt-1 w-full bg-[#071828] border border-[#122236] rounded-lg p-3 text-white"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name (J G A I M Pathmasiri)"
              />
            </div>

            <div>
              <label className="text-sm text-[var(--muted)]">Email or Student ID</label>
              <input
                className="mt-1 w-full bg-[#071828] border border-[#122236] rounded-lg p-3 text-white"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="e.g., 2021IT123 or you@mail.com"
              />
            </div>

            <div>
              <label className="text-sm text-[var(--muted)]">Password</label>
              <input
                type="password"
                className="mt-1 w-full bg-[#071828] border border-[#122236] rounded-lg p-3 text-white"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
              />
            </div>

            <div>
              <label className="text-sm text-[var(--muted)]">Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="mt-1 w-full bg-[#071828] border border-[#122236] rounded-lg p-3 text-white"
              >
                <option value="student">Student</option>
                <option value="lecturer">Lecturer</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-[var(--muted)]">Registration No (optional)</label>
              <input
                className="mt-1 w-full bg-[#071828] border border-[#122236] rounded-lg p-3 text-white"
                value={regNo}
                onChange={(e) => setRegNo(e.target.value)}
                placeholder="e.g., ITBNM-2211-0112"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg mt-2 text-lg font-semibold bg-gradient-to-r from-[var(--accent-from)] to-[var(--accent-to)]"
            >
              Sign in
            </button>
          </form>

          <p className="text-center text-sm text-[var(--muted)] mt-4">&copy; Student360. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}

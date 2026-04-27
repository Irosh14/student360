// src/pages/admin/Dashboard.jsx
import React from "react";
import Navbar from "../../components/Navbar";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold mb-4">Admin Panel</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[var(--card)] p-6 rounded-xl border border-[#122232] shadow">
            <h3 className="font-semibold">Upload Results (CSV)</h3>
            <p className="text-[var(--muted)] mt-2">Upload student results for bulk import (backend required).</p>
            <button className="mt-3 px-4 py-2 rounded bg-gradient-to-r from-[var(--accent-from)] to-[var(--accent-to)]">Upload CSV</button>
          </div>

          <div className="bg-[var(--card)] p-6 rounded-xl border border-[#122232] shadow">
            <h3 className="font-semibold">User Management</h3>
            <p className="text-[var(--muted)] mt-2">Create lecturer / student accounts.</p>
            <button
              onClick={()=>window.location="/admin/add-user"}
              className="mt-3 px-4 py-2 rounded bg-[#1b2b3a]"
            >
              Add User
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

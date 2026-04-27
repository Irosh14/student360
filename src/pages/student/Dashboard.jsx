// src/pages/student/Dashboard.jsx
import React, { useRef } from "react";
import Navbar from "../../components/Navbar";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

export default function StudentDashboard() {

  // ===== DEMO DATA =====
  const studentName = "John Silva";
  const attentionRate = 82;
  const behaviorScore = 74;
  const examBehaviorScore = 88;

  const appeals = [
    { week: "Week 2", reason: "Looked down to pick pen", status: "Pending" },
    { week: "Week 3", reason: "Talking accusation incorrect", status: "Approved" },
  ];

  const overallScore = Math.round(
    (attentionRate + behaviorScore + examBehaviorScore) / 3
  );

  // ===== BADGE =====
  let badge = "";
  let badgeColor = "";

  if (overallScore >= 80) {
    badge = "Excellent Student 🏆";
    badgeColor = "text-green-400";
  } else if (overallScore >= 60) {
    badge = "Good Student 👍";
    badgeColor = "text-yellow-400";
  } else {
    badge = "Needs Improvement ⚠";
    badgeColor = "text-red-400";
  }

  // ===== CHART DATA =====
  const attentionData = [
    { week: "W1", score: 72 },
    { week: "W2", score: 80 },
    { week: "W3", score: 77 },
    { week: "W4", score: 83 },
  ];

  const behaviorData = [
    { name: "Attention", value: attentionRate },
    { name: "Behavior", value: behaviorScore },
    { name: "Exam", value: examBehaviorScore },
  ];

  // ===== REF FOR PDF =====
  const dashboardRef = useRef();

  // ===== PDF DOWNLOAD FUNCTION =====
  const downloadPDF = async () => {

    const canvas = await html2canvas(dashboardRef.current, {
      scale: 2,
      useCORS: true,
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("Student_Dashboard_Report.pdf");
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* EVERYTHING INSIDE THIS DIV WILL GO TO PDF */}
      <div ref={dashboardRef} className="max-w-6xl mx-auto px-6 py-8 bg-[#020817] text-white">

        <h1 className="text-3xl font-bold mb-2">Welcome Back 👋</h1>
        <p className={`text-lg font-semibold ${badgeColor}`}>{badge}</p>

        {/* ===== METRICS ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          <MetricCard title="Attention Rate" value={`${attentionRate}%`} />
          <MetricCard title="Behavior Score" value={`${behaviorScore}%`} />
          <MetricCard title="Exam Score" value={`${examBehaviorScore}%`} />
          <MetricCard title="Overall Score" value={`${overallScore}%`} />
        </div>

        {/* ===== LINE CHART ===== */}
        <div className="bg-[#0b2236] p-6 rounded-xl border mt-8">
          <h2 className="font-semibold mb-4">Attention Trend</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={attentionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#4f8cff"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* ===== BAR CHART ===== */}
        <div className="bg-[#0b2236] p-6 rounded-xl border mt-6">
          <h2 className="font-semibold mb-4">Score Comparison</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={behaviorData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#22c55e" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* ===== APPEALS ===== */}
        <div className="bg-[#0b2236] p-6 rounded-xl border mt-6">
          <h2 className="font-semibold mb-4">My Appeals</h2>
          {appeals.map((item, index) => (
            <div key={index} className="border-b py-2">
              <p className="font-semibold">{item.week}</p>
              <p className="text-sm text-gray-400">{item.reason}</p>
              <p className="text-xs mt-1">Status: {item.status}</p>
            </div>
          ))}
        </div>

        {/* ===== AI RECOMMENDATION ===== */}
        <div className="bg-[#0b2236] p-6 rounded-xl border mt-6">
          <h2 className="font-semibold mb-2">AI Recommendation</h2>
          <p>
            Maintain your strong exam performance. Improve classroom attention
            by reducing phone usage.
          </p>
        </div>
      </div>

      {/* ===== PDF BUTTON ===== */}
      <div className="text-center mt-6">
        <button
          onClick={downloadPDF}
          className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold shadow"
        >
          Download Full Dashboard PDF
        </button>
      </div>
    </div>
  );
}

// ===== METRIC CARD =====
function MetricCard({ title, value }) {
  return (
    <div className="bg-[#0b2236] p-5 rounded-xl border shadow">
      <div className="text-sm">{title}</div>
      <div className="text-2xl font-bold mt-2">{value}</div>
    </div>
  );
}
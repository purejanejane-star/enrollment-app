"use client";

import { useEffect, useState } from "react";

const stats = [
  {
    value: "1.200",
    label: "Active Participant",
    change: "+20",
    positive: true,
  },
  {
    value: "89",
    label: "Active Claims",
    change: "+5%",
    positive: true,
  },
  {
    value: "45.700.000",
    label: "Total Claims (IDR)",
    change: "+8%",
    positive: true,
  },
  {
    value: "2.200",
    label: "All Participants",
    change: "+15%",
    positive: true,
  },
];

const activities = [
  { title: "Endorsement Plan Automation", time: "2 menit yang lalu" },
  { title: "Claim diajukan - #CLM-2026-001", time: "1 jam yang lalu" },
  { title: "Endorsement Penambahan Peserta", time: "3 jam yang lalu" },
];

export default function DashboardPage() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`dashboard-page ${visible ? "visible" : ""}`}>
      <div className="dashboard-header">
        <h1 className="dashboard-title">Dashboard</h1>
        <p className="dashboard-subtitle">
          Selamat datang di Enrollment Portal - Healthcare Provider
        </p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, i) => (
          <div
            className="stat-card"
            key={i}
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
            <div
              className={`stat-change ${
                stat.positive ? "positive" : "negative"
              }`}
            >
              {stat.change}
            </div>
          </div>
        ))}
      </div>

      <div className="activity-card">
        <h2 className="activity-title">Aktivitas Terbaru</h2>
        <ol className="activity-list">
          {activities.map((item, i) => (
            <li key={i} className="activity-item">
              <div className="activity-content">
                <span className="activity-name">{item.title}</span>
                <span className="activity-time">{item.time}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

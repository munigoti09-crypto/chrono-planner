import React from "react";

const STATS_CONFIG = [
  { key: "total",     label: "Total",     color: "#a78bfa" },
  { key: "upcoming",  label: "Upcoming",  color: "#60a5fa" },
  { key: "completed", label: "Completed", color: "#34d399" },
];

/**
 * StatsBar — three summary metric cards.
 * Props: stats { total, upcoming, completed }
 */
export default function StatsBar({ stats }) {
  return (
    <div className="grid grid-cols-3 gap-4 mb-8">
      {STATS_CONFIG.map(({ key, label, color }) => (
        <div
          key={key}
          className="rounded-xl p-4 text-center"
          style={{
            background: "rgba(15,18,30,0.80)",
            border: "1px solid rgba(124,58,237,0.15)",
          }}
        >
          <div
            className="text-2xl font-bold mb-0.5"
            style={{ color, fontFamily: "'DM Mono', monospace" }}
          >
            {stats[key]}
          </div>
          <div
            className="text-xs text-slate-500"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}

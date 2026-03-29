import React from "react";
import { formatDate, isNearDue, getStatusLabel, getStatusColors } from "../../utils/helpers";

/**
 * TaskCard — single task display card.
 * Props: task, onToggle(id), onDelete(id)
 */
export default function TaskCard({ task, onToggle, onDelete }) {
  const near   = isNearDue(task.date, task.time);
  const done   = task.status === "completed";
  const colors = getStatusColors(task);
  const label  = getStatusLabel(task);

  return (
    <div
      className="rounded-xl p-4 group transition-all duration-300 hover:-translate-y-0.5"
      style={{
        background:      "rgba(15,18,30,0.85)",
        border:          `1px solid ${colors.border}`,
        backdropFilter:  "blur(12px)",
        boxShadow:
          near && !done
            ? "0 0 20px rgba(245,158,11,0.12)"
            : "0 4px 24px rgba(0,0,0,0.40)",
        opacity: done ? 0.72 : 1,
      }}
    >
      <div className="flex items-start justify-between gap-3">
        {/* Left: checkbox + content */}
        <div className="flex items-start gap-3 flex-1 min-w-0">
          {/* Checkbox */}
          <button
            onClick={() => onToggle(task.id)}
            className="mt-0.5 w-5 h-5 rounded-md flex-shrink-0 flex items-center justify-center transition-all duration-200 border"
            style={{
              background:   done ? "linear-gradient(135deg,#7c3aed,#2563eb)" : "transparent",
              borderColor:  done ? "#7c3aed" : "rgba(124,58,237,0.40)",
            }}
          >
            {done && <span className="text-white text-xs">✓</span>}
          </button>

          {/* Text */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3
                className="text-sm font-semibold text-slate-200 truncate"
                style={{
                  fontFamily: "'DM Mono', monospace",
                  textDecoration: done ? "line-through" : "none",
                }}
              >
                {task.title}
              </h3>

              {near && !done && (
                <span
                  className="px-2 py-0.5 rounded-full text-xs font-bold animate-pulse"
                  style={{
                    background: "rgba(245,158,11,0.15)",
                    color: "#fcd34d",
                    fontFamily: "'DM Mono', monospace",
                  }}
                >
                  ⏰ Soon
                </span>
              )}
            </div>

            {task.desc && (
              <p
                className="text-xs text-slate-500 mt-1 line-clamp-2"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                {task.desc}
              </p>
            )}

            <div className="flex items-center gap-3 mt-2 flex-wrap">
              <span
                className="text-xs text-slate-500"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                📅 {formatDate(task.date)}
              </span>
              <span
                className="text-xs text-slate-500"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                🕐 {task.time}
              </span>
              <span
                className="px-2 py-0.5 rounded-full text-xs font-medium"
                style={{
                  background: colors.bg,
                  color:      colors.text,
                  fontFamily: "'DM Mono', monospace",
                }}
              >
                {label}
              </span>
            </div>
          </div>
        </div>

        {/* Delete button — visible on hover */}
        <button
          onClick={() => onDelete(task.id)}
          className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-red-500/20"
          style={{ color: "#f87171" }}
          title="Delete task"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

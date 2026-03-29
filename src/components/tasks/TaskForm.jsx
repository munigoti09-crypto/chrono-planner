import React, { useState } from "react";
import Spinner from "../ui/Spinner";

const INPUT_BASE = {
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(124,58,237,0.20)",
  color: "#e2e8f0",
  fontFamily: "'DM Mono', monospace",
  colorScheme: "dark",
};
const FOCUS_BORDER = "rgba(124,58,237,0.70)";
const BLUR_BORDER  = "rgba(124,58,237,0.20)";

const focusHandler = (e) => (e.target.style.borderColor = FOCUS_BORDER);
const blurHandler  = (e) => (e.target.style.borderColor = BLUR_BORDER);

/**
 * TaskForm — controlled form to create a new task.
 * Props: onAdd(taskData) — called after the simulated save delay
 */
export default function TaskForm({ onAdd }) {
  const [title,   setTitle]   = useState("");
  const [desc,    setDesc]    = useState("");
  const [date,    setDate]    = useState("");
  const [time,    setTime]    = useState("");
  const [saving,  setSaving]  = useState(false);

  const isValid = title.trim() && date && time;

  const submit = () => {
    if (!isValid) return;
    setSaving(true);
    setTimeout(() => {
      onAdd({ title, desc, date, time });
      setTitle(""); setDesc(""); setDate(""); setTime("");
      setSaving(false);
    }, 900);
  };

  return (
    <div
      className="rounded-2xl p-6"
      style={{
        background: "rgba(15,18,30,0.80)",
        border: "1px solid rgba(124,58,237,0.20)",
        backdropFilter: "blur(16px)",
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-5">
        <span style={{ color: "#7c3aed", fontSize: 16 }}>◈</span>
        <h2
          className="text-sm font-bold text-slate-300"
          style={{ fontFamily: "'DM Mono', monospace", letterSpacing: "0.14em" }}
        >
          NEW TASK
        </h2>
      </div>

      <div className="space-y-3">
        {/* Title */}
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task title *"
          className="w-full px-4 py-2.5 rounded-lg text-sm outline-none"
          style={INPUT_BASE}
          onFocus={focusHandler}
          onBlur={blurHandler}
        />

        {/* Description */}
        <textarea
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="Description (optional)"
          rows={2}
          className="w-full px-4 py-2.5 rounded-lg text-sm outline-none resize-none"
          style={INPUT_BASE}
          onFocus={focusHandler}
          onBlur={blurHandler}
        />

        {/* Date + Time */}
        <div className="grid grid-cols-2 gap-3">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg text-sm outline-none"
            style={INPUT_BASE}
            onFocus={focusHandler}
            onBlur={blurHandler}
          />
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg text-sm outline-none"
            style={INPUT_BASE}
            onFocus={focusHandler}
            onBlur={blurHandler}
          />
        </div>
      </div>

      {/* Submit */}
      <button
        onClick={submit}
        disabled={saving || !isValid}
        className="mt-4 w-full py-2.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 transition-all duration-200 hover:opacity-90 active:scale-95 disabled:opacity-40"
        style={{
          fontFamily: "'DM Mono', monospace",
          background: "linear-gradient(135deg,#7c3aed,#2563eb)",
          boxShadow: "0 0 20px rgba(124,58,237,0.35)",
        }}
      >
        {saving ? <><Spinner /> Saving…</> : "→ Add Task"}
      </button>

      {/* Reminder note */}
      <p
        className="mt-3 text-center text-xs text-slate-600"
        style={{ fontFamily: "'DM Mono', monospace" }}
      >
        ✉ Email reminder will be sent at scheduled time
      </p>
    </div>
  );
}

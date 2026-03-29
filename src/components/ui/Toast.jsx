import React, { useEffect } from "react";

const COLOR_MAP = {
  success: "from-emerald-500/20 to-teal-500/10 border-emerald-500/40 text-emerald-300",
  error:   "from-red-500/20    to-rose-500/10  border-red-500/40    text-red-300",
  info:    "from-violet-500/20 to-indigo-500/10 border-violet-500/40 text-violet-300",
};
const ICON_MAP = { success: "✓", error: "✕", info: "✦" };

/**
 * Toast — auto-dismissing notification banner.
 * Props: message, type ("success"|"error"|"info"), onDone callback
 */
export default function Toast({ message, type = "info", onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3200);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div
      className={`fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl border bg-gradient-to-r backdrop-blur-xl shadow-2xl animate-slide-in ${COLOR_MAP[type]}`}
      style={{ fontFamily: "'DM Mono', monospace", fontSize: 13 }}
    >
      <span className="text-lg font-bold">{ICON_MAP[type]}</span>
      <span>{message}</span>
    </div>
  );
}

import React from "react";

const BASE_STYLE = {
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(124,58,237,0.20)",
  color: "#e2e8f0",
  caretColor: "#7c3aed",
  fontFamily: "'DM Mono', monospace",
};

const FOCUS_BORDER  = "rgba(124,58,237,0.70)";
const BLUR_BORDER   = "rgba(124,58,237,0.20)";

/**
 * Field — labelled text / email / password input.
 * Props: label, value, onChange, placeholder, type
 */
export default function Field({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <div>
      <label
        className="block text-xs font-medium mb-1.5 text-slate-400"
        style={{ fontFamily: "'DM Mono', monospace", letterSpacing: "0.08em" }}
      >
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-2.5 rounded-lg text-sm outline-none transition-all duration-200"
        style={BASE_STYLE}
        onFocus={(e) => (e.target.style.borderColor = FOCUS_BORDER)}
        onBlur={(e)  => (e.target.style.borderColor = BLUR_BORDER)}
      />
    </div>
  );
}

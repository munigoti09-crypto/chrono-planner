import React, { useState } from "react";

/**
 * Navbar — sticky top navigation bar.
 * Props: user { name, email }, nearDueCount, onLogout
 */
export default function Navbar({ user, nearDueCount, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      className="sticky top-0 z-40 border-b"
      style={{
        background:    "rgba(8,11,20,0.85)",
        borderColor:   "rgba(124,58,237,0.15)",
        backdropFilter:"blur(20px)",
      }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-md flex items-center justify-center"
            style={{ background: "linear-gradient(135deg,#7c3aed,#2563eb)" }}
          >
            <span className="text-white text-xs font-bold">◈</span>
          </div>
          <span
            className="text-white font-bold text-sm"
            style={{ fontFamily: "'DM Mono', monospace", letterSpacing: "0.18em" }}
          >
            CHRONO
          </span>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Due-soon badge */}
          {nearDueCount > 0 && (
            <div
              className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium animate-pulse"
              style={{
                background: "rgba(245,158,11,0.12)",
                border:     "1px solid rgba(245,158,11,0.30)",
                color:      "#fcd34d",
                fontFamily: "'DM Mono', monospace",
              }}
            >
              ⏰ {nearDueCount} due soon
            </div>
          )}

          {/* User menu */}
          <div className="relative">
            <button
              onClick={() => setMenuOpen((p) => !p)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-slate-300 hover:bg-white/5 transition-all"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                style={{ background: "linear-gradient(135deg,#7c3aed,#2563eb)" }}
              >
                {user.name[0].toUpperCase()}
              </div>
              <span className="hidden sm:block">{user.name}</span>
            </button>

            {menuOpen && (
              <div
                className="absolute right-0 top-full mt-2 w-44 rounded-xl overflow-hidden border shadow-2xl z-50"
                style={{
                  background:    "rgba(15,18,30,0.98)",
                  borderColor:   "rgba(124,58,237,0.25)",
                  backdropFilter:"blur(24px)",
                }}
              >
                <div
                  className="px-4 py-3 border-b"
                  style={{ borderColor: "rgba(124,58,237,0.15)" }}
                >
                  <p
                    className="text-xs text-slate-400 truncate"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    {user.email}
                  </p>
                </div>
                <button
                  onClick={onLogout}
                  className="w-full text-left px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  → Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

import React, { useState } from "react";
import Field   from "../ui/Field";
import Spinner from "../ui/Spinner";

/**
 * LoginPage — authentication screen (UI only, no backend).
 * Props: onLogin(user) callback
 */
export default function LoginPage({ onLogin }) {
  const [mode,     setMode]     = useState("login"); // "login" | "signup"
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [name,     setName]     = useState("");
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");

  const switchMode = (m) => { setMode(m); setError(""); };

  const submit = () => {
    setError("");
    if (!email || !password || (mode === "signup" && !name)) {
      setError("Please fill in all fields.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Enter a valid email address.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin({ name: name || email.split("@")[0], email });
    }, 1400);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: "#080b14" }}
    >
      {/* Star field */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: [
            "radial-gradient(1px 1px at 15% 20%, rgba(180,160,255,0.6) 0%, transparent 100%)",
            "radial-gradient(1px 1px at 75% 10%, rgba(120,180,255,0.5) 0%, transparent 100%)",
            "radial-gradient(1px 1px at 40% 60%, rgba(200,160,255,0.4) 0%, transparent 100%)",
            "radial-gradient(1px 1px at 85% 75%, rgba(120,200,255,0.5) 0%, transparent 100%)",
            "radial-gradient(1px 1px at 25% 85%, rgba(180,140,255,0.4) 0%, transparent 100%)",
          ].join(", "),
        }}
      />

      {/* Aurora glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[340px] opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, #7c3aed 0%, #2563eb 50%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative z-10 w-full max-w-md mx-auto px-6">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 mb-4">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg,#7c3aed,#2563eb)",
                boxShadow: "0 0 24px rgba(124,58,237,0.6)",
              }}
            >
              <span className="text-white font-bold text-base">◈</span>
            </div>
            <span
              className="text-white font-bold text-xl"
              style={{ fontFamily: "'DM Mono', monospace", letterSpacing: "0.18em" }}
            >
              CHRONO
            </span>
          </div>
          <p
            className="text-slate-400 text-sm"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            Precision Task Scheduling
          </p>
        </div>

        {/* Card */}
        <div
          className="rounded-2xl border p-8"
          style={{
            background: "rgba(15,18,30,0.90)",
            borderColor: "rgba(124,58,237,0.25)",
            backdropFilter: "blur(24px)",
            boxShadow:
              "0 0 60px rgba(124,58,237,0.10), 0 4px 40px rgba(0,0,0,0.60)",
          }}
        >
          {/* Mode tabs */}
          <div
            className="flex rounded-lg p-1 mb-7"
            style={{ background: "rgba(255,255,255,0.04)" }}
          >
            {["login", "signup"].map((m) => (
              <button
                key={m}
                onClick={() => switchMode(m)}
                className="flex-1 py-2 rounded-md text-sm font-medium transition-all duration-200 capitalize"
                style={{
                  fontFamily: "'DM Mono', monospace",
                  background:
                    mode === m
                      ? "linear-gradient(135deg,#7c3aed,#2563eb)"
                      : "transparent",
                  color: mode === m ? "#fff" : "#94a3b8",
                  boxShadow:
                    mode === m ? "0 0 16px rgba(124,58,237,0.40)" : "none",
                }}
              >
                {m}
              </button>
            ))}
          </div>

          {/* Fields */}
          <div className="space-y-4">
            {mode === "signup" && (
              <Field
                label="Full Name"
                value={name}
                onChange={setName}
                placeholder="Ada Lovelace"
              />
            )}
            <Field
              label="Email Address"
              value={email}
              onChange={setEmail}
              placeholder="ada@example.com"
              type="email"
            />
            <Field
              label="Password"
              value={password}
              onChange={setPassword}
              placeholder="••••••••"
              type="password"
            />
          </div>

          {/* Error */}
          {error && (
            <div
              className="mt-4 text-xs px-3 py-2 rounded-lg"
              style={{
                background: "rgba(239,68,68,0.10)",
                color: "#fca5a5",
                fontFamily: "'DM Mono', monospace",
              }}
            >
              ⚠ {error}
            </div>
          )}

          {/* Submit */}
          <button
            onClick={submit}
            disabled={loading}
            className="mt-6 w-full py-3 rounded-xl font-semibold text-sm text-white flex items-center justify-center gap-2 transition-all duration-200 hover:opacity-90 active:scale-95 disabled:opacity-60"
            style={{
              fontFamily: "'DM Mono', monospace",
              background: "linear-gradient(135deg,#7c3aed,#2563eb)",
              boxShadow: loading ? "none" : "0 0 24px rgba(124,58,237,0.50)",
            }}
          >
            {loading ? (
              <Spinner />
            ) : mode === "login" ? (
              "→ Access Dashboard"
            ) : (
              "→ Create Account"
            )}
          </button>
        </div>

        <p
          className="text-center text-xs text-slate-600 mt-6"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          UI Preview · No backend connected
        </p>
      </div>
    </div>
  );
}

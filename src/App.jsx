import React, { useState } from "react";
import LoginPage from "./components/auth/LoginPage";
import Dashboard from "./components/dashboard/Dashboard";

/**
 * App — root component, manages auth state.
 * Renders LoginPage when logged out, Dashboard when logged in.
 */
export default function App() {
  const [user, setUser] = useState(null);

  return user ? (
    <Dashboard user={user} onLogout={() => setUser(null)} />
  ) : (
    <LoginPage onLogin={setUser} />
  );
}

import React, { useState } from "react";
import Navbar    from "./Navbar";
import StatsBar  from "./StatsBar";
import TaskForm  from "../tasks/TaskForm";
import TaskList  from "../tasks/TaskList";
import Toast     from "../ui/Toast";
import { useTasks } from "../../hooks/useTasks";
import { useToast } from "../../hooks/useToast";
import { getGreeting, isNearDue } from "../../utils/helpers";

const FILTERS = ["all", "upcoming", "completed"];

/**
 * Dashboard — main authenticated view.
 * Props: user { name, email }, onLogout
 */
export default function Dashboard({ user, onLogout }) {
  const { tasks, addTask, toggleTask, deleteTask, stats } = useTasks();
  const { toast, showToast, clearToast } = useToast();
  const [filter, setFilter] = useState("all");

  const nearDueCount = tasks.filter(
    (t) => isNearDue(t.date, t.time) && t.status !== "completed"
  ).length;

  const handleAdd = async (data) => {
    await addTask({ ...data, email: user?.email });
    showToast("Task saved successfully ✦", "success");
  };

  const handleDelete = (id) => {
    deleteTask(id);
    showToast("Task removed", "info");
  };

  return (
    <div className="min-h-screen" style={{ background: "#080b14" }}>
      {/* Ambient aurora */}
      <div
        className="fixed top-0 inset-x-0 h-64 pointer-events-none opacity-10"
        style={{
          background:
            "radial-gradient(ellipse at 50% -20%, #7c3aed 0%, #2563eb 40%, transparent 70%)",
        }}
      />

      <Navbar user={user} nearDueCount={nearDueCount} onLogout={onLogout} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Page heading */}
        <div className="mb-8">
          <h1
            className="text-2xl font-bold text-white mb-1"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            Good {getGreeting()}, {user.name.split(" ")[0]}
          </h1>
          <p
            className="text-slate-500 text-sm"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>

        <StatsBar stats={stats} />

        {/* Main layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-6">
          {/* Left: form */}
          <div>
            <TaskForm onAdd={handleAdd} />
          </div>

          {/* Right: list */}
          <div>
            {/* Filter tabs */}
            <div className="flex gap-2 mb-4">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className="px-4 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 capitalize"
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    background:
                      filter === f
                        ? "linear-gradient(135deg,#7c3aed,#2563eb)"
                        : "rgba(255,255,255,0.04)",
                    color:       filter === f ? "#fff" : "#64748b",
                    border:      `1px solid ${filter === f ? "transparent" : "rgba(124,58,237,0.15)"}`,
                    boxShadow:   filter === f ? "0 0 14px rgba(124,58,237,0.30)" : "none",
                  }}
                >
                  {f}
                </button>
              ))}
            </div>

            <TaskList
              tasks={tasks}
              filter={filter}
              onToggle={toggleTask}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </div>

      {/* Toast notification */}
      {toast && (
        <Toast
          key={toast.key}
          message={toast.message}
          type={toast.type}
          onDone={clearToast}
        />
      )}
    </div>
  );
}

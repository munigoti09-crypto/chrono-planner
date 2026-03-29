import React from "react";
import TaskCard from "./TaskCard";

const EMPTY_MESSAGES = {
  all:       "No tasks scheduled",
  upcoming:  "No upcoming tasks",
  completed: "No completed tasks yet",
};

/**
 * TaskList — filtered list of TaskCard components.
 * Props: tasks[], filter ("all"|"upcoming"|"completed"), onToggle, onDelete
 */
export default function TaskList({ tasks, filter, onToggle, onDelete }) {
  const filtered = tasks.filter((t) => {
    if (filter === "upcoming")  return t.status === "upcoming";
    if (filter === "completed") return t.status === "completed";
    return true; // "all"
  });

  if (!filtered.length) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="text-4xl mb-3 opacity-30">◈</div>
        <p
          className="text-slate-600 text-sm"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          {EMPTY_MESSAGES[filter] ?? "No tasks found"}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {filtered.map((task) => (
        <div key={task.id} className="animate-card-appear">
          <TaskCard task={task} onToggle={onToggle} onDelete={onDelete} />
        </div>
      ))}
    </div>
  );
}

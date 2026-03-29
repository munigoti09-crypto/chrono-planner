import { useState } from "react";
import { uid } from "../utils/helpers";

const SEED_TASKS = [
  {
    id: uid(),
    title: "Review project spec",
    desc: "Go through the updated product requirements doc",
    date: new Date().toISOString().split("T")[0],
    time: "14:00",
    status: "upcoming",
    createdAt: Date.now() - 3_600_000,
  },
  {
    id: uid(),
    title: "Team standup call",
    desc: "Daily sync with engineering team",
    date: new Date().toISOString().split("T")[0],
    time: "10:00",
    status: "completed",
    createdAt: Date.now() - 7_200_000,
  },
];

/**
 * useTasks — central state management for the task list.
 * Returns tasks array + CRUD helpers.
 */
export function useTasks() {
  const [tasks, setTasks] = useState(SEED_TASKS);

  const addTask = async ({ title, desc, date, time, email }) => {
    try {
      // Connect to the Node.js backend
      const response = await fetch('https://backend-7cgl.onrender.com/api/schedule', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          time: time,
          email: email || "your@email.com",
          message: title // using task title as the scheduled message
        })
      });

      const data = await response.json();
      
      if (response.ok) {
        console.log("Success:", data.message);
        
        // Add to local state after successful backend save
        const task = {
          id: uid(),
          title: title.trim(),
          desc: desc.trim(),
          date,
          time,
          status: "upcoming",
          createdAt: Date.now(),
        };
        setTasks((prev) => [task, ...prev]);
        return task;
      } else {
        console.error("Error from backend:", data.error);
        alert("Failed to save schedule to backend: " + data.error);
      }
    } catch (error) {
      console.error("Failed to connect to backend:", error);
      alert("Failed to connect to backend.");
    }
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === "completed" ? "upcoming" : "completed" }
          : t
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const stats = {
    total:     tasks.length,
    upcoming:  tasks.filter((t) => t.status === "upcoming").length,
    completed: tasks.filter((t) => t.status === "completed").length,
  };

  return { tasks, addTask, toggleTask, deleteTask, stats };
}

/** Generate a short unique ID */
export const uid = () => Math.random().toString(36).slice(2, 10);

/** Zero-pad a number to 2 digits */
export const pad = (n) => String(n).padStart(2, "0");

/** Format a date string (YYYY-MM-DD) to a readable label */
export function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/** True when the task is due within the next 2 hours */
export function isNearDue(dateStr, timeStr) {
  if (!dateStr || !timeStr) return false;
  const due  = new Date(`${dateStr}T${timeStr}`);
  const now  = new Date();
  const diff = due - now;
  return diff > 0 && diff < 2 * 60 * 60 * 1000;
}

/** True when the task due date-time has already passed */
export function isOverdue(dateStr, timeStr) {
  if (!dateStr || !timeStr) return false;
  return new Date(`${dateStr}T${timeStr}`) < new Date();
}

/** Return a time-of-day greeting string */
export function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "morning";
  if (h < 17) return "afternoon";
  return "evening";
}

/** Derive the display status label for a task */
export function getStatusLabel(task) {
  if (task.status === "completed") return "Completed";
  if (isOverdue(task.date, task.time)) return "Overdue";
  if (isNearDue(task.date, task.time)) return "Due Soon";
  return "Upcoming";
}

/** Return colour tokens for a task's current status */
export function getStatusColors(task) {
  const label = getStatusLabel(task);
  switch (label) {
    case "Completed":
      return { bg: "rgba(16,185,129,0.12)", border: "rgba(16,185,129,0.30)", text: "#6ee7b7" };
    case "Overdue":
      return { bg: "rgba(239,68,68,0.10)",  border: "rgba(239,68,68,0.30)",  text: "#fca5a5" };
    case "Due Soon":
      return { bg: "rgba(245,158,11,0.10)", border: "rgba(245,158,11,0.30)", text: "#fcd34d" };
    default:
      return { bg: "rgba(124,58,237,0.08)", border: "rgba(124,58,237,0.25)", text: "#a78bfa" };
  }
}

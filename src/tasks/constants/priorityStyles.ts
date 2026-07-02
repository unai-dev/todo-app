import type { Task } from "../interfaces/task.interface";

export const priorityStyles: Record<Task["priority"], string> = {
  alta: "bg-[var(--joy-coral)]/15 text-[var(--joy-coral)]",
  media: "bg-[var(--joy-yellow)]/25 text-[oklch(0.55_0.13_75)]",
  baja: "bg-[var(--joy-mint)]/20 text-[oklch(0.5_0.1_165)]",
};

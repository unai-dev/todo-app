import type { FC } from "react";
import type { Task } from "../interfaces/task.interface";
import { cn } from "@/lib/utils";
import { Check, Trash2 } from "lucide-react";
import { priorityStyles } from "../constants/priorityStyles";

interface Props {
  tasks: Task[];

  onUpdate: (id: number) => void;
  onDelete: (id: number) => void;
}

export const TaskList: FC<Props> = ({ tasks, onUpdate, onDelete }) => {
  const handleUpdate = (id: number) => {
    onUpdate(id);
  };

  const handleDelete = (id: number) => {
    onDelete(id);
  };
  return (
    <>
      <section className="flex flex-col gap-3">
        {tasks.length === 0 && (
          <div className="rounded-3xl bg-card p-10 text-center">
            <p className="font-heading text-xl font-600 text-foreground">
              ¡Nada por aquí! ✨
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Agrega una tarea para empezar el día.
            </p>
          </div>
        )}

        {tasks.map((task) => {
          return (
            <article
              key={task.id}
              className={cn(
                "group flex items-center gap-3 rounded-3xl bg-card p-4 shadow-[0_8px_24px_-14px_oklch(0.4_0.1_40/0.4)] transition-all",
                task.done && "opacity-70",
              )}
            >
              <button
                onClick={() => handleUpdate(task.id)}
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full border-2 transition-all",
                  task.done
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-transparent text-transparent hover:border-primary",
                )}
              >
                <Check className="size-5" strokeWidth={3} />
              </button>

              <div className="min-w-0 flex-1">
                <p
                  className={cn(
                    "truncate text-base font-600 text-foreground",
                    task.done && "line-through decoration-2",
                  )}
                >
                  {task.text}
                </p>
                <div className="mt-1.5 flex items-center gap-2">
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[0.7rem] font-700 capitalize",
                      priorityStyles[task.priority],
                    )}
                  >
                    {task.priority}
                  </span>
                </div>
              </div>

              <button
                onClick={() => handleDelete(task.id)}
                aria-label="Eliminar tarea"
                className="flex size-9 shrink-0 items-center justify-center rounded-xl text-muted-foreground opacity-0 transition-all hover:bg-destructive/10 hover:text-destructive group-hover:opacity-100"
              >
                <Trash2 className="size-4" />
              </button>
            </article>
          );
        })}
      </section>
    </>
  );
};

import { useState } from "react";

import type { Task } from "./tasks/interfaces/task.interface";
import { ProgressBar } from "./components/shared/ProgressBar";
import { AddBar } from "./components/shared/AddBar";
import { TaskList } from "./tasks/components/TaskList";
import { TaskHeader } from "./tasks/components/TaskHeader";
import { CustomFooter } from "./components/shared/CustomFooter";

export const TodoApp = () => {
  const [tasks, setTasks] = useState<Task[]>([]);

  const toggle = (id: number) =>
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );

  const remove = (id: number) =>
    setTasks((prev) => prev.filter((task) => task.id !== id));

  const addTask = (text: string) => {
    if (text.trim() === "") return;

    const newTask: Task = {
      id: Date.now(),
      text: text.trim(),
      done: false,
      priority: "media",
    };

    setTasks([...tasks, newTask]);
  };

  const doneCount = tasks.filter((t) => t.done).length;
  const progress = tasks.length
    ? Math.round((doneCount / tasks.length) * 100)
    : 0;

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col gap-6 px-4 py-8 sm:py-12">
      {/* Header */}
      <TaskHeader />

      {/* Progress card */}
      <ProgressBar
        doneCount={doneCount}
        progress={progress}
        total={tasks.length}
      />

      {/* Add task */}
      <AddBar onQuery={addTask} />

      {/* Task list */}
      <TaskList tasks={tasks} onUpdate={toggle} onDelete={remove} />

      {/* Footer */}
      <CustomFooter text="Hecho con cariño · Organiza tu día con una sonrisa" />
    </main>
  );
};

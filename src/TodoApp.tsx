import { useEffect, useReducer } from "react";

import { ProgressBar } from "./components/shared/ProgressBar";
import { AddBar } from "./components/shared/AddBar";
import { TaskList } from "./tasks/components/TaskList";
import { TaskHeader } from "./tasks/components/TaskHeader";
import { CustomFooter } from "./components/shared/CustomFooter";
import {
  getTasksInitialState,
  taskReducer,
} from "./tasks/reducer/tasks.reducer";

export const TodoApp = () => {
  const [state, dispatch] = useReducer(taskReducer, getTasksInitialState());

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(state));
  }, [state]);

  const { tasks, completed, progress } = state;

  const toggle = (id: number) => dispatch({ type: "TOGGLE_TODO", payload: id });

  const remove = (id: number) => dispatch({ type: "DELETE_TODO", payload: id });

  const addTask = (text: string) =>
    dispatch({ type: "ADD_TODO", payload: text });

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col gap-6 px-4 py-8 sm:py-12">
      {/* Header */}
      <TaskHeader />

      {/* Progress card */}
      <ProgressBar
        doneCount={completed}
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

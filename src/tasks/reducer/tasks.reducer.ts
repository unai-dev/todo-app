import type { Task } from "../interfaces/task.interface";

// STATE
interface TaskState {
  tasks: Task[];
  completed: number;
  progress: number;
}

// ACTION
type TaskAction =
  | { type: "ADD_TODO"; payload: string }
  | { type: "TOGGLE_TODO"; payload: number }
  | { type: "DELETE_TODO"; payload: number };

// INITIAL STATE
export const getTasksInitialState = (): TaskState => {
  const localStorageState = localStorage.getItem("tasks");

  if (!localStorageState)
    return {
      tasks: [],
      completed: 0,
      progress: 0,
    };

  return JSON.parse(localStorageState);
};

// REDUCER
export const taskReducer = (
  state: TaskState,
  action: TaskAction,
): TaskState => {
  switch (action.type) {
    case "ADD_TODO": {
      if (action.payload.trim() === "") return state;

      const newTask: Task = {
        id: Date.now(),
        text: action.payload.trim(),
        done: false,
        priority: "media",
      };

      const currentTodos = [...state.tasks, newTask];
      const completedTodos = currentTodos.filter((todo) => todo.done).length;

      return {
        ...state,
        tasks: currentTodos,
        progress: Math.round((completedTodos / currentTodos.length) * 100),
      };
    }

    case "TOGGLE_TODO": {
      const currentTodos = state.tasks.map((task) =>
        task.id === action.payload ? { ...task, done: !task.done } : task,
      );
      const completedTodos = currentTodos.filter((todo) => todo.done).length;

      return {
        ...state,
        tasks: currentTodos,
        completed: currentTodos.filter((t) => t.done).length,
        progress: Math.round((completedTodos / currentTodos.length) * 100),
      };
    }
    case "DELETE_TODO": {
      const currentTodos = state.tasks.filter(
        (todo) => todo.id !== action.payload,
      );
      const completedTodos = currentTodos.filter((task) => task.done).length;
      return {
        ...state,
        tasks: currentTodos,
        completed: completedTodos,
        progress: currentTodos.length
          ? Math.round((completedTodos / currentTodos.length) * 100)
          : 0,
      };
    }
    default:
      return state;
  }
};

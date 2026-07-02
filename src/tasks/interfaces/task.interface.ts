export interface Task {
  id: number;
  text: string;
  done: boolean;
  priority: "alta" | "media" | "baja";
}

import type { Task } from "../context/TodoContext";

export function useFilterTodos(tasks: Task[]) {
  const completed = tasks.filter(task => task.completed);
  const pending = tasks.filter(task => !task.completed);

  return { completed, pending, all: tasks };
}

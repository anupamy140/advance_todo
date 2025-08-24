import { useContext } from "react";
import TodoContext from "../context/TodoContext";
import { useFilterTodos } from "../hooks/useFilterTodos";

export default function Completed() {
  const todoContext = useContext(TodoContext);
  if (!todoContext) throw new Error("Completed must be used inside TodoProvider");

  const { tasks, toggleTask, removeTask } = todoContext;
  const { completed } = useFilterTodos(tasks);

  return (
    <div className="todo-container">
      <h2>Completed Tasks</h2>
      <ul className="task-list">
        {completed.map(task => (
          <li key={task.id} className="completed">
            <span onClick={() => toggleTask(task.id)}>{task.text}</span>
            <button className="delete-btn" onClick={() => removeTask(task.id)}>✖</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

import { useState,useContext } from "react";
import type { ChangeEvent } from "react";
import TodoContext from "../context/TodoContext";
import { useFilterTodos } from "../hooks/useFilterTodos";

export default function Home() {
  const todoContext = useContext(TodoContext);
  if (!todoContext) throw new Error("Home must be used inside TodoProvider");

  const { tasks, addTask, toggleTask, removeTask } = todoContext;
  const { pending } = useFilterTodos(tasks);

  const [newTask, setNewTask] = useState("");

  const handleAdd = () => {
    if (newTask.trim()) {
      addTask(newTask);
      setNewTask("");
    }
  };

  return (
    <div className="todo-container">
      <h2>Todo List</h2>

      <div className="input-section">
        <input
          type="text"
          value={newTask}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setNewTask(e.target.value)}
          placeholder="Enter a new task..."
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <h3>Pending Tasks ({pending.length})</h3>
      <ul className="task-list">
        {pending.map(task => (
          <li key={task.id}>
            <span onClick={() => toggleTask(task.id)}>{task.text}</span>
            <button className="delete-btn" onClick={() => removeTask(task.id)}>✖</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

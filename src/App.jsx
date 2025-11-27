import TaskForm from "./TaskForm";
import useTasks from "../src/hooks/useTasks";
import { useContext } from "react";
import { ThemeContext } from "../src/contexts/ThemeContext";
import "./App.css";

function App() {
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();
  const { theme, toggleTheme } = useContext(ThemeContext);

  const confirmDelete = (id) => {
    const ok = window.confirm("Are you sure you want to delete this task?");
    if (ok) {
      deleteTask(id);
    }
  };

  return (
    <div className={`app-container ${theme}`}>
      <header>
        <h1>Task Manager</h1>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </button>
      </header>

      <TaskForm onAddTask={addTask} />

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className={`task-item ${task.done ? "done" : ""}`}>
            <div className="task-info">
              <span className="task-title">{task.title}</span>
              <span className="task-meta">{task.priority}</span>
            </div>

            <div className="task-actions">
              <button className="btn" onClick={() => toggleTask(task.id)}>
                {task.done ? "Undo" : "Done"}
              </button>

              <button
                className="btn danger"
                onClick={() => confirmDelete(task.id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import TaskItem from "../components/TaskItem";

const API_BASE_URL = "http://localhost:8000/api";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const token = localStorage.getItem("access_token") || null;

  useEffect(() => {
    if (token) fetchTasks();
    else window.location.href = "/login";
  }, [token]);

  const fetchTasks = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/tasks/`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 401) {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        window.location.href = "/login";
        return;
      }

      if (!res.ok) throw new Error("Failed to fetch tasks");
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.error("Fetch tasks error:", err);
    }
  };

  const toggleTask = async (id) => {
    try {
      const task = tasks.find((t) => t.id === id);
      if (!task) return;

      const res = await fetch(`${API_BASE_URL}/tasks/${id}/`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ done: !task.done }),
      });

      if (!res.ok) throw new Error("Failed to toggle task");

      fetchTasks();
    } catch (err) {
      console.error("Toggle task error:", err);
    }
  };

  const deleteTask = async (id) => {
    try {
      const res = await fetch(`${API_BASE_URL}/tasks/${id}/`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Failed to delete task");
      fetchTasks();
    } catch (err) {
      console.error("Delete task error:", err);
    }
  };

  return (
    <div className="container">
      <h2>Your Tasks</h2>

      <Link to="/add-task">
        <button className="btn" style={{ marginBottom: 20 }}>
          + Add New Task
        </button>
      </Link>

      {tasks.length === 0 ? (
        <p className="empty">No tasks found.</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={() => toggleTask(task.id)}
              onDelete={() => deleteTask(task.id)}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

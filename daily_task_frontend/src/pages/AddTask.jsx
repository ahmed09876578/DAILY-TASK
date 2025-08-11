import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE_URL = "http://localhost:8000/api";

export default function AddTask() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const token = localStorage.getItem("access_token");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/tasks/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          description,
          deadline: deadline ? new Date(deadline).toISOString() : null,
          done,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.detail || "Failed to add task");
      }

      alert("Task added successfully!");
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container panel" style={{ maxWidth: 480, margin: "auto" }}>
      <h2 style={{ marginBottom: 20 }}>Add New Task</h2>
      <form style={{display:"grid"}}onSubmit={handleSubmit}>

        <label>Title*</label>
        <input
          type="text"
          className="input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ marginBottom: 16 }}
        />

        <label>Description</label>
        <textarea
          className="input"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ marginBottom: 16 }}
        />

        <label>Deadline</label>
        <input
          type="datetime-local"
          className="input"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          style={{ marginBottom: 16 }}
        />

        <label style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
          <input
            type="checkbox"
            checked={done}
            onChange={(e) => setDone(e.target.checked)}
          />
          Done
        </label>

        <button
          type="submit"
          className="btn"
          style={{ width: "100%", padding: "12px 0" }}
        >
          Add Task
        </button>
      </form>
      {error && (
        <p style={{ color: "#ff6b6b", marginTop: 16, fontWeight: "600" }}>
          {error}
        </p>
      )}
    </div>
  );
}

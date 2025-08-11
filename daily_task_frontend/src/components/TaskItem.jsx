import React, { useState } from "react";

export default function TaskItem({ task, onToggle, onDelete, onSave }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title || "");

  const save = () => {
    if (!title.trim()) return;
    onSave(task.id, { title: title.trim() });
    setEditing(false);
  };

  return (
    <li className={`task-item ${task.done ? "done" : ""}`}>
      <label className="task-left">
        <input type="checkbox" checked={!!task.done} onChange={()=>onToggle(task.id)} />
        {editing ? (
          <input className="edit-input" value={title} onChange={e=>setTitle(e.target.value)} onBlur={save} onKeyDown={e=> e.key==='Enter' && save()} autoFocus />
        ) : (
          <div className="task-body">
            <div className="task-title">{task.title}</div>
            {task.deadline && <time className="task-due">{new Date(task.deadline).toLocaleString()}</time>}
          </div>
        )}
      </label>

      <div className="task-actions">
        <button className="icon" onClick={()=>setEditing(v=>!v)}>✎</button>
        <button className="icon danger" onClick={()=>onDelete(task.id)}>🗑</button>
      </div>
    </li>
  );
}
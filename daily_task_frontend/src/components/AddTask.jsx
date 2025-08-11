import React, { useState } from "react";

export default function AddTask({ onAdd }) {
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({ title: title.trim(), deadline: deadline || null });
    setTitle("");
    setDeadline("");
  };

  return (
    <form className="add-form" onSubmit={submit}>
      <input className="input" placeholder="Task title" value={title} onChange={e=>setTitle(e.target.value)} />
      <input className="input" type="datetime-local" value={deadline} onChange={e=>setDeadline(e.target.value)} />
      <button className="btn">Add</button>
    </form>
  );
}
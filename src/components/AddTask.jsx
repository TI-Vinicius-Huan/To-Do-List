import React, { useState } from "react";

export default function AddTask({ onAdd }) {
  const [value, setValue] = useState("");
  const [priority, setPriority] = useState("Média");

  function handleSubmit(e) {
    e.preventDefault();
    if (!value.trim()) return;
    onAdd(value, priority);
    setValue("");
    setPriority("Média");
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        aria-label="Nova tarefa"
        placeholder="Adicione uma nova tarefa..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="select-priority"
      >
        <option>Baixa</option>
        <option>Média</option>
        <option>Alta</option>
      </select>

      <button className="btn" type="submit">
        Adicionar
      </button>
    </form>
  );
}

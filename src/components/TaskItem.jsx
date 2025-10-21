import React, { useState } from "react";

export default function TaskItem({ task, onToggle, onRemove, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [temp, setTemp] = useState(task.text);

  function saveEdit() {
    const trimmed = temp.trim();
    if (trimmed) {
      onEdit(trimmed);
      setEditing(false);
    } else {
      setTemp(task.text);
      setEditing(false);
    }
  }

  return (
    <li className={`task-item ${task.done ? "done" : ""}`}>
      <label className="checkbox-label">
        <input type="checkbox" checked={task.done} onChange={onToggle} />
        <span className="check-custom" />
      </label>

      {!editing ? (
        <div className="task-content">
          <div>
            <span className="task-text">{task.text}</span>
            {/* prioridade exibida ao lado */}
            <span className={`priority ${task.priority?.toLowerCase()}`}>
              {task.priority}
            </span>
          </div>

          <div className="task-actions">
            <button
              className="btn small"
              onClick={() => {
                setEditing(true);
                setTemp(task.text);
              }}
            >
              Editar
            </button>
            <button className="btn small danger" onClick={onRemove}>
              Remover
            </button>
          </div>
        </div>
      ) : (
        <div className="task-edit">
          <input
            value={temp}
            onChange={(e) => setTemp(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && saveEdit()}
          />
          <div>
            <button className="btn small" onClick={saveEdit}>
              Salvar
            </button>
            <button
              className="btn small"
              onClick={() => {
                setEditing(false);
                setTemp(task.text);
              }}
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </li>
  );
}

import React from "react";
import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onToggleDone, onRemove, onEdit }) {
  if (!tasks.length) {
    return <p className="empty">Nenhuma tarefa — adicione a primeira!</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={() => onToggleDone(task.id)}
          onRemove={() => onRemove(task.id)}
          onEdit={(newText) => onEdit(task.id, newText)}
        />
      ))}
    </ul>
  );
}

import { useState } from "react";
import "./App.css";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import bg from "./assets/icons/gif-prog.gif"; // ✅ import correto

function App() {
  // --- Estados principais ---
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  // --- Funções de tarefas ---
  const addTask = (text) => {
    if (!text.trim()) return;
    const newTask = { id: Date.now(), text, done: false };
    setTasks([...tasks, newTask]);
  };

  const toggleDone = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const removeTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const editTask = (id, newText) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, text: newText } : t)));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter((t) => !t.done));
  };

  // --- Filtro ---
  const filteredTasks = tasks.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "completed") return t.done;
    return true;
  });

  // --- JSX ---
  return (
    <div
      className="app-container dark"
      style={{
        minHeight: "100vh",
        width: "100%",
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center center",
        backgroundAttachment: "fixed",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        margin: 0,
      }}
    >
      {/* CARD PRINCIPAL */}
      <div className="todo-card">
        <header>
          <h1>To-Do List</h1>
          <p className="subtitle">Simples, rápida e salva no navegador</p>
        </header>

        <main>
          <AddTask onAdd={addTask} />

          {/* Botões de filtro */}
          <div className="filters" style={{ marginBottom: "16px" }}>
            <button
              className={`btn small ${filter === "all" ? "active" : ""}`}
              onClick={() => setFilter("all")}
            >
              Todas
            </button>
            <button
              className={`btn small ${filter === "active" ? "active" : ""}`}
              onClick={() => setFilter("active")}
            >
              Ativas
            </button>
            <button
              className={`btn small ${filter === "completed" ? "active" : ""}`}
              onClick={() => setFilter("completed")}
            >
              Concluídas
            </button>
          </div>

          <TaskList
            tasks={filteredTasks}
            onToggleDone={toggleDone}
            onRemove={removeTask}
            onEdit={editTask}
          />

          <div className="actions">
            <span>{tasks.filter((t) => !t.done).length} tarefas pendentes</span>
            <button
              className="btn"
              onClick={clearCompleted}
              disabled={!tasks.some((t) => t.done)}
            >
              Limpar concluídas
            </button>
          </div>
        </main>

        <footer>
          <small>Melhor experiêcia para voçê!!!</small>
        </footer>
      </div>
    </div>
  );
}

export default App;

import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Lora:ital,wght@0,400;0,600;1,400&family=Inter:wght@300;400;500;600&display=swap');

  :root {
    --ivory:   #F5F1EC;
    --beige:   #D8D2CB;
    --forest:  #31493C;
    --sage:    #5F7A69;
    --charcoal:#1E1E1E;
    --card-bg: #FDFAF6;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: var(--ivory);
    font-family: 'Inter', sans-serif;
    min-height: 100vh;
  }

  .app {
    min-height: 100vh;
    background: var(--ivory);
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 48px 16px 80px;
  }

  /* HEADER — Playfair Display only here */
  .header {
    text-align: center;
    margin-bottom: 48px;
  }

  .header-label {
    font-family: 'Inter', sans-serif;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.3em;
    color: var(--sage);
    text-transform: uppercase;
    margin-bottom: 12px;
  }

  .header h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(42px, 8vw, 80px);
    font-weight: 900;
    color: var(--charcoal);
    line-height: 0.9;
    letter-spacing: -2px;
  }

  .header h1 span {
    display: block;
    color: transparent;
    -webkit-text-stroke: 2px var(--forest);
  }

  /* TABS — Inter */
  .tabs {
    display: flex;
    margin-bottom: 40px;
    border: 2px solid var(--forest);
    overflow: hidden;
    width: 100%;
    max-width: 560px;
  }

  .tab {
    flex: 1;
    padding: 12px 20px;
    background: transparent;
    border: none;
    font-family: 'Inter', sans-serif;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    cursor: pointer;
    color: var(--forest);
    transition: all 0.2s;
    border-right: 2px solid var(--forest);
  }

  .tab:last-child { border-right: none; }

  .tab.active {
    background: var(--forest);
    color: var(--ivory);
  }

  .tab .badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    font-size: 10px;
    margin-left: 6px;
    font-family: 'Inter', sans-serif;
    font-weight: 600;
  }

  .tab.active .badge {
    background: var(--ivory);
    color: var(--forest);
  }

  .tab:not(.active) .badge {
    background: var(--forest);
    color: var(--ivory);
  }

  /* CARD */
  .main-card {
    width: 100%;
    max-width: 560px;
    background: var(--card-bg);
    border: 2px solid var(--beige);
    box-shadow: 6px 6px 0 var(--forest);
  }

  /* ADD TASK — Inter */
  .add-section {
    padding: 24px;
    border-bottom: 2px solid var(--beige);
    display: flex;
  }

  .task-input {
    flex: 1;
    padding: 14px 16px;
    border: 2px solid var(--beige);
    border-right: none;
    background: var(--ivory);
    font-family: 'Inter', sans-serif;
    font-size: 14px;
    font-weight: 400;
    color: var(--charcoal);
    outline: none;
    transition: border-color 0.15s, background 0.15s;
  }

  .task-input::placeholder { color: var(--sage); opacity: 0.6; }
  .task-input:focus {
    background: var(--card-bg);
    border-color: var(--sage);
  }

  .add-btn {
    padding: 14px 22px;
    background: var(--forest);
    color: var(--ivory);
    border: 2px solid var(--forest);
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.08em;
    cursor: pointer;
    transition: all 0.15s;
    white-space: nowrap;
  }

  .add-btn:hover { background: var(--sage); border-color: var(--sage); }

  /* TASKS LIST */
  .tasks-area { min-height: 280px; }

  .task-item {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 18px 24px;
    border-bottom: 1px solid var(--beige);
    transition: background 0.15s;
    animation: slideIn 0.2s ease;
  }

  @keyframes slideIn {
    from { opacity: 0; transform: translateY(-8px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .task-item:hover { background: #EDE9E2; }
  .task-item:last-child { border-bottom: none; }

  .check-btn {
    width: 22px;
    height: 22px;
    border: 2px solid var(--sage);
    border-radius: 50%;
    background: transparent;
    cursor: pointer;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.15s;
    font-size: 11px;
    color: transparent;
    font-family: 'Inter', sans-serif;
  }

  .task-item.done .check-btn {
    background: var(--forest);
    border-color: var(--forest);
    color: var(--ivory);
  }

  .check-btn:hover { background: var(--beige); }
  .task-item.done .check-btn:hover { background: var(--sage); border-color: var(--sage); }

  /* Lora serif for task text */
  .task-text {
    flex: 1;
    font-family: 'Lora', serif;
    font-size: 14px;
    font-weight: 400;
    color: var(--charcoal);
    line-height: 1.6;
    transition: all 0.2s;
  }

  .task-item.done .task-text {
    text-decoration: line-through;
    color: var(--sage);
    opacity: 0.7;
    font-style: italic;
  }

  .task-num {
    font-family: 'Inter', sans-serif;
    font-size: 10px;
    font-weight: 300;
    color: var(--beige);
    letter-spacing: 0.05em;
    flex-shrink: 0;
  }

  .delete-btn {
    width: 30px;
    height: 30px;
    border: 1.5px solid transparent;
    background: transparent;
    cursor: pointer;
    color: var(--beige);
    font-size: 13px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 2px;
    transition: all 0.15s;
    flex-shrink: 0;
    font-family: 'Inter', sans-serif;
  }

  .delete-btn:hover {
    border-color: var(--forest);
    color: var(--forest);
    background: var(--ivory);
  }

  /* EMPTY STATE */
  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 60px 24px;
    color: var(--sage);
    gap: 10px;
  }

  .empty-state .big-icon {
    font-size: 34px;
    opacity: 0.35;
  }

  .empty-state p {
    font-family: 'Inter', sans-serif;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.15em;
    text-transform: uppercase;
  }

  .empty-state small {
    font-family: 'Lora', serif;
    font-size: 13px;
    font-style: italic;
    color: var(--sage);
    opacity: 0.6;
  }

  /* PAGINATION — Inter */
  .pagination {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 24px;
    border-top: 2px solid var(--beige);
    background: var(--ivory);
  }

  .page-btn {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px 14px;
    border: 2px solid var(--forest);
    background: var(--card-bg);
    font-family: 'Inter', sans-serif;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    cursor: pointer;
    color: var(--forest);
    transition: all 0.15s;
    box-shadow: 2px 2px 0 var(--forest);
  }

  .page-btn:hover:not(:disabled) {
    background: var(--forest);
    color: var(--ivory);
    transform: translate(-1px, -1px);
    box-shadow: 3px 3px 0 var(--sage);
  }

  .page-btn:disabled {
    opacity: 0.3;
    cursor: not-allowed;
    box-shadow: none;
  }

  .page-info {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .page-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--beige);
    transition: background 0.15s;
    cursor: pointer;
  }

  .page-dot.active { background: var(--forest); }

  /* TRASH — Lora italic for deleted text */
  .trash-item {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 16px 24px;
    border-bottom: 1px solid var(--beige);
    opacity: 0.7;
    animation: slideIn 0.2s ease;
  }

  .trash-item:last-child { border-bottom: none; }

  .trash-icon-sm {
    font-size: 13px;
    flex-shrink: 0;
    color: var(--sage);
    font-family: 'Inter', sans-serif;
  }

  .trash-text {
    flex: 1;
    font-family: 'Lora', serif;
    font-size: 13px;
    font-style: italic;
    color: var(--sage);
    text-decoration: line-through;
    line-height: 1.5;
  }

  .restore-btn {
    padding: 5px 10px;
    border: 1.5px solid var(--sage);
    background: transparent;
    font-family: 'Inter', sans-serif;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.1em;
    color: var(--sage);
    cursor: pointer;
    transition: all 0.15s;
    text-transform: uppercase;
  }

  .restore-btn:hover {
    border-color: var(--forest);
    color: var(--ivory);
    background: var(--forest);
  }

  .trash-clear-bar {
    padding: 12px 24px;
    border-bottom: 2px solid var(--beige);
    display: flex;
    justify-content: flex-end;
  }

  .clear-all-btn {
    padding: 6px 14px;
    border: 2px solid var(--forest);
    background: var(--forest);
    color: var(--ivory);
    font-family: 'Inter', sans-serif;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.15s;
  }

  .clear-all-btn:hover { background: var(--sage); border-color: var(--sage); }

  /* FOOTER — Inter */
  .footer-stats {
    text-align: center;
    margin-top: 28px;
    font-family: 'Inter', sans-serif;
    font-size: 11px;
    font-weight: 400;
    color: var(--sage);
    letter-spacing: 0.15em;
    text-transform: uppercase;
  }

  @keyframes pageSlideIn {
    from { opacity: 0; transform: translateX(20px); }
    to { opacity: 1; transform: translateX(0); }
  }
  @keyframes pageSlideBack {
    from { opacity: 0; transform: translateX(-20px); }
    to { opacity: 1; transform: translateX(0); }
  }
`;

const TASKS_PER_PAGE = 4;

export default function TodoApp() {
  const [view, setView] = useState("tasks");
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState([]);
  const [trash, setTrash] = useState([]);
  const [page, setPage] = useState(0);
  const [slideDir, setSlideDir] = useState("forward");

  const totalPages = Math.max(1, Math.ceil(tasks.length / TASKS_PER_PAGE));
  const safePage = Math.min(page, totalPages - 1);
  const pagedTasks = tasks.slice(safePage * TASKS_PER_PAGE, safePage * TASKS_PER_PAGE + TASKS_PER_PAGE);

  const addTask = () => {
    if (!input.trim()) return;
    setTasks(prev => [{ id: Date.now(), text: input.trim(), done: false }, ...prev]);
    setInput("");
    setSlideDir("back");
    setPage(0);
  };

  const toggleDone = (id) =>
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));

  const deleteTask = (id) => {
    const task = tasks.find(t => t.id === id);
    setTrash(prev => [{ ...task, deletedAt: Date.now() }, ...prev]);
    const newTasks = tasks.filter(t => t.id !== id);
    setTasks(newTasks);
    const newTotal = Math.max(1, Math.ceil(newTasks.length / TASKS_PER_PAGE));
    if (safePage >= newTotal) setPage(Math.max(0, newTotal - 1));
  };

  const restoreTask = (id) => {
    const task = trash.find(t => t.id === id);
    setTrash(prev => prev.filter(t => t.id !== id));
    setTasks(prev => [{ id: task.id, text: task.text, done: false }, ...prev]);
  };

  const clearTrash = () => setTrash([]);

  const goPage = (dir) => {
    setSlideDir(dir > 0 ? "forward" : "back");
    setPage(p => Math.min(Math.max(0, p + dir), totalPages - 1));
  };

  return (
    <>
      <style>{styles}</style>
      <div className="app">

        {/* Header — Playfair Display only */}
        <div className="header">
          <div className="header-label">— Task Manager —</div>
          <h1>
            TODO
            <span>LIST.</span>
          </h1>
        </div>

        {/* Tabs — Inter */}
        <div className="tabs">
          <button className={`tab ${view === "tasks" ? "active" : ""}`} onClick={() => setView("tasks")}>
            Tasks <span className="badge">{tasks.length}</span>
          </button>
          <button className={`tab ${view === "trash" ? "active" : ""}`} onClick={() => setView("trash")}>
            Trash <span className="badge">{trash.length}</span>
          </button>
        </div>

        <div className="main-card">
          {view === "tasks" ? (
            <>
              {/* Add Task */}
              <div className="add-section">
                <input
                  className="task-input"
                  placeholder="Add your tasks here..."
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && addTask()}
                />
                <button className="add-btn" onClick={addTask}>+ ADD</button>
              </div>

              {/* Task List */}
              <div
                className="tasks-area"
                key={`${safePage}-${slideDir}`}
                style={{
                  animation: slideDir === "forward"
                    ? "pageSlideIn 0.25s ease"
                    : "pageSlideBack 0.25s ease"
                }}
              >
                {tasks.length === 0 ? (
                  <div className="empty-state">
                    <div className="big-icon">✦</div>
                    <small>No tasks yet — add your first one above</small>
                  </div>
                ) : (
                  pagedTasks.map((task, i) => (
                    <div key={task.id} className={`task-item ${task.done ? "done" : ""}`}>
                      <span className="task-num">
                        {String(safePage * TASKS_PER_PAGE + i + 1).padStart(2, "0")}
                      </span>
                      <button className="check-btn" onClick={() => toggleDone(task.id)}>
                        {task.done ? "✓" : ""}
                      </button>
                      <span className="task-text">{task.text}</span>
                      <button className="delete-btn" onClick={() => deleteTask(task.id)} title="Delete">
                        ✕
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Pagination */}
              {tasks.length > TASKS_PER_PAGE && (
                <div className="pagination">
                  <button className="page-btn" onClick={() => goPage(-1)} disabled={safePage === 0}>
                    ← Prev
                  </button>
                  <div className="page-info">
                    {Array.from({ length: totalPages }).map((_, i) => (
                      <div
                        key={i}
                        className={`page-dot ${i === safePage ? "active" : ""}`}
                        onClick={() => {
                          setSlideDir(i > safePage ? "forward" : "back");
                          setPage(i);
                        }}
                      />
                    ))}
                  </div>
                  <button className="page-btn" onClick={() => goPage(1)} disabled={safePage >= totalPages - 1}>
                    Next →
                  </button>
                </div>
              )}
            </>
          ) : (
            <>
              {/* Trash */}
              {trash.length > 0 && (
                <div className="trash-clear-bar">
                  <button className="clear-all-btn" onClick={clearTrash}>Clear All</button>
                </div>
              )}
              <div className="tasks-area">
                {trash.length === 0 ? (
                  <div className="empty-state">
                    <div className="big-icon">🗑</div>
                    <p>Trash is empty</p>
                    <small>Deleted tasks will appear here</small>
                  </div>
                ) : (
                  trash.map(task => (
                    <div key={task.id} className="trash-item">
                      <span className="trash-icon-sm">✕</span>
                      <span className="trash-text">{task.text}</span>
                      <button className="restore-btn" onClick={() => restoreTask(task.id)}>Restore</button>
                    </div>
                  ))
                )}
              </div>
            </>
          )}
        </div>

        <div className="footer-stats">
          {tasks.filter(t => t.done).length} completed · {tasks.filter(t => !t.done).length} remaining
        </div>
      </div>
    </>
  );
}